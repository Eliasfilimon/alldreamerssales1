package com.alldreamers.backend;

import com.alldreamers.backend.domain.*;
import com.alldreamers.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class BootstrapData {

    @Bean
    CommandLineRunner seedData(UserRepository users,
                               CategoryRepository categories,
                               ProductRepository products,
                               ProductImageRepository images,
                               ReviewRepository reviews) {
        return args -> {
            if (products.count() > 0) return;

            User s1 = new User(); s1.setEmail("seller1@example.com"); s1.setPasswordHash("noop"); s1.getRoles().add(Role.SELLER); users.save(s1);
            User s2 = new User(); s2.setEmail("seller2@example.com"); s2.setPasswordHash("noop"); s2.getRoles().add(Role.SELLER); users.save(s2);
            User s3 = new User(); s3.setEmail("seller3@example.com"); s3.setPasswordHash("noop"); s3.getRoles().add(Role.SELLER); users.save(s3);

            Category smartphones = new Category(); smartphones.setName("smartphones"); categories.save(smartphones);
            Category powerTools = new Category(); powerTools.setName("power-tools"); categories.save(powerTools);
            Category computers = new Category(); computers.setName("computers"); categories.save(computers);
            Category electronics = new Category(); electronics.setName("electronics"); categories.save(electronics);

            java.util.function.BiConsumer<Product, String> addImage = (p, url) -> {
                ProductImage img = new ProductImage();
                img.setProduct(p);
                img.setUrl(url);
                img.setSortOrder(0);
                images.save(img);
            };

            Product p1 = new Product();
            p1.setSeller(s1); p1.setName("Samsung Galaxy A54 - 128GB"); p1.setDescription("Simu ya kisasa yenye kamera ya MP 50 na betri ya kudumu sana.");
            p1.setBrand("Samsung"); p1.setPrice(new BigDecimal("1850000")); p1.setStock(50); p1.setStatus(ProductStatus.ACTIVE); p1.setCategory(smartphones);
            products.save(p1); addImage.accept(p1, "https://via.placeholder.com/300x300?text=Samsung+A54");

            Product p2 = new Product();
            p2.setSeller(s2); p2.setName("Bosch GSB 500 Power Drill"); p2.setDescription("Drill ya umeme yenye nguvu kuu kwa ujenzi na ufundi.");
            p2.setBrand("Bosch"); p2.setPrice(new BigDecimal("450000")); p2.setStock(30); p2.setStatus(ProductStatus.ACTIVE); p2.setCategory(powerTools);
            products.save(p2); addImage.accept(p2, "https://via.placeholder.com/300x300?text=Bosch+Drill");

            Product p3 = new Product();
            p3.setSeller(s1); p3.setName("HP Laptop 15\" - Intel i5"); p3.setDescription("Kompyuta ya mkononi kwa kazi na masomo, RAM 8GB, SSD 256GB.");
            p3.setBrand("HP"); p3.setPrice(new BigDecimal("2750000")); p3.setStock(20); p3.setStatus(ProductStatus.ACTIVE); p3.setCategory(computers);
            products.save(p3); addImage.accept(p3, "https://via.placeholder.com/300x300?text=HP+Laptop");

            Product p4 = new Product();
            p4.setSeller(s2); p4.setName("Makita Circular Saw 7¼\""); p4.setDescription("Msumeno wa umeme kwa kukata mbao na vifaa vingine vya ujenzi.");
            p4.setBrand("Makita"); p4.setPrice(new BigDecimal("850000")); p4.setStock(0); p4.setStatus(ProductStatus.ACTIVE); p4.setCategory(powerTools);
            products.save(p4); addImage.accept(p4, "https://via.placeholder.com/300x300?text=Makita+Saw");

            Product p5 = new Product();
            p5.setSeller(s3); p5.setName("iPhone 15 Pro - 256GB"); p5.setDescription("Simu ya hali ya juu kutoka Apple, kamera za kisasa na uwezo mkubwa.");
            p5.setBrand("Apple"); p5.setPrice(new BigDecimal("4200000")); p5.setStock(15); p5.setStatus(ProductStatus.ACTIVE); p5.setCategory(smartphones);
            products.save(p5); addImage.accept(p5, "https://via.placeholder.com/300x300?text=iPhone+15");

            Product p6 = new Product();
            p6.setSeller(s2); p6.setName("DeWalt Impact Driver Set"); p6.setDescription("Set kamili ya vifaa vya kuunganisha na screws za kila aina.");
            p6.setBrand("DeWalt"); p6.setPrice(new BigDecimal("650000")); p6.setStock(40); p6.setStatus(ProductStatus.ACTIVE); p6.setCategory(powerTools);
            products.save(p6); addImage.accept(p6, "https://via.placeholder.com/300x300?text=DeWalt+Set");

            Product p7 = new Product();
            p7.setSeller(s3); p7.setName("LG Smart TV 43\" 4K"); p7.setDescription("TV ya kisasa yenye internet na ubora wa picha wa 4K Ultra HD.");
            p7.setBrand("LG"); p7.setPrice(new BigDecimal("1650000")); p7.setStock(25); p7.setStatus(ProductStatus.ACTIVE); p7.setCategory(electronics);
            products.save(p7); addImage.accept(p7, "https://via.placeholder.com/300x300?text=LG+TV");

            Product p8 = new Product();
            p8.setSeller(s2); p8.setName("Milwaukee Angle Grinder"); p8.setDescription("Grinder ya umeme kwa kukata chuma na kutengeneza.");
            p8.setBrand("Milwaukee"); p8.setPrice(new BigDecimal("380000")); p8.setStock(35); p8.setStatus(ProductStatus.ACTIVE); p8.setCategory(powerTools);
            products.save(p8); addImage.accept(p8, "https://via.placeholder.com/300x300?text=Milwaukee+Grinder");

            for (Product p : List.of(p1, p2, p3, p4, p5, p6, p7, p8)) {
                Review r = new Review();
                r.setProduct(p);
                r.setUser(s1);
                r.setRating(5);
                r.setComment("Great product!");
                reviews.save(r);
            }
        };
    }
}
