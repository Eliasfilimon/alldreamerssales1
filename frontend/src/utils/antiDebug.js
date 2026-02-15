const isProd = import.meta.env.PROD
const isEnabled = isProd

class AntiDebug {
  constructor() {
    this.isDevToolsOpen = false
    this.checkInterval = null
    this.warningCount = 0
    this.maxWarnings = 3
    
    if (isEnabled) {
      this.init()
    }
  }
  
  init() {
    this.startDevToolsDetection()
    this.protectConsole()
    this.blockDebuggerKeyboards()
    this.blockContextMenu()
    this.detectDebuggerStatement()
    this.preventSourceViewing()
    this.detectTimingAttacks()
    this.startConsoleCleaner()
  }
  
  startDevToolsDetection() {
    const checkDevTools = () => {
      const widthThreshold = window.outerWidth - window.innerWidth > 160
      const heightThreshold = window.outerHeight - window.innerHeight > 160
      const orientation = widthThreshold ? 'vertical' : 'horizontal'
      
      if (heightThreshold && widthThreshold || 
          window.Firebug && window.Firebug.chrome && window.Firebug.chrome.isInitialized) {
        this.handleDevToolsDetected()
      }
      
      const element = new Image()
      Object.defineProperty(element, 'id', {
        get: () => {
          this.handleDevToolsDetected()
        }
      })
    }
    
    this.checkInterval = setInterval(checkDevTools, 1000)
    checkDevTools()
  }
  
  protectConsole() {
    const methods = ['log', 'debug', 'info', 'warn', 'error', 'table', 'trace', 'dir', 'dirxml', 'group', 'groupCollapsed', 'groupEnd', 'clear', 'count', 'countReset', 'assert', 'profile', 'profileEnd', 'time', 'timeLog', 'timeEnd', 'timeStamp']
    
    methods.forEach(method => {
      if (console[method]) {
        console[method] = () => {}
      }
    })
    
    if (Object.freeze) {
      Object.freeze(console)
    }
  }
  
  blockDebuggerKeyboards() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'F12' || 
          (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
          (e.ctrlKey && e.key === 'U') ||
          (e.ctrlKey && e.key === 'S')) {
        e.preventDefault()
        this.handleDevToolsDetected()
        return false
      }
    }, true)
  }
  
  blockContextMenu() {
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault()
      return false
    }, true)
  }
  
  detectDebuggerStatement() {
    setInterval(() => {
      const before = Date.now()
      debugger
      const after = Date.now()
      if (after - before > 100) {
        this.handleDevToolsDetected()
      }
    }, 50)
  }
  
  preventSourceViewing() {
    document.addEventListener('selectstart', (e) => {
      e.preventDefault()
      return false
    })
    
    document.addEventListener('copy', (e) => {
      e.preventDefault()
      return false
    })
    
    if (document.styleSheets) {
      for (let i = 0; i < document.styleSheets.length; i++) {
        try {
          document.styleSheets[i].disabled = false
        } catch(e) {}
      }
    }
  }
  
  detectTimingAttacks() {
    let lastTime = performance.now()
    
    setInterval(() => {
      const now = performance.now()
      const diff = now - lastTime
      
      if (diff > 200) {
        this.handleDevToolsDetected()
      }
      
      lastTime = now
    }, 100)
  }
  
  startConsoleCleaner() {
    setInterval(() => {
      if (typeof console.clear === 'function') {
        try {
          console.clear()
        } catch(e) {}
      }
    }, 3000)
  }
  
  handleDevToolsDetected() {
    if (this.isDevToolsOpen) return
    
    this.isDevToolsOpen = true
    this.warningCount++
    
    if (this.warningCount >= this.maxWarnings) {
      this.lockApplication()
    } else {
      alert(`Security Warning ${this.warningCount}/${this.maxWarnings}: DevTools detected. Further attempts will lock your session.`)
      this.isDevToolsOpen = false
    }
  }
  
  lockApplication() {
    sessionStorage.clear()
    localStorage.clear()
    
    document.body.innerHTML = `
      <div style="display: flex; justify-content: center; align-items: center; height: 100vh; font-family: Arial, sans-serif;">
        <div style="text-align: center;">
          <h1 style="color: #dc3545;">Access Denied</h1>
          <p>Security policy violation detected.</p>
          <p>Please refresh the page and do not use developer tools.</p>
        </div>
      </div>
    `
    
    if (this.checkInterval) {
      clearInterval(this.checkInterval)
    }
    
    fetch('/api/v1/security/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'DEVTOOLS_DETECTED',
        timestamp: new Date().toISOString()
      })
    }).catch(() => {})
  }
  
  destroy() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval)
    }
  }
}

let antiDebugInstance = null

export const initAntiDebug = () => {
  if (!antiDebugInstance && isEnabled) {
    antiDebugInstance = new AntiDebug()
  }
  return antiDebugInstance
}

export const destroyAntiDebug = () => {
  if (antiDebugInstance) {
    antiDebugInstance.destroy()
    antiDebugInstance = null
  }
}

export default { initAntiDebug, destroyAntiDebug }
