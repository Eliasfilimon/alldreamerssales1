package com.alldreamers.backend.domain;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "banner_assets")
public class BannerAsset {
    @Id
    @GeneratedValue
    private UUID id;

    @Column(nullable = false, length = 255)
    private String url;

    @Column(length = 200)
    private String altText;

    public UUID getId() { return id; }
    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    public String getAltText() { return altText; }
    public void setAltText(String altText) { this.altText = altText; }
}
