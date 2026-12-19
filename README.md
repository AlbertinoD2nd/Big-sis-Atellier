[index.html](https://github.com/user-attachments/files/36590738/index.html)
C:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\index.htmlC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\style3.cssC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\style 1.jsC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\python class.code-workspaceC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\Logo.pngC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\images\4a2245bc-8a51-4914-8e11-81b424de2da9.JPG
C:\Users\Agent 1\Desktop\everything on <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Big Sis Attelia & Accessories</title>

    <link rel="stylesheet" href="style3.css">

    <link rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

</head>

<body>

    <header>

        <div class="Logo">
            <img src="Logo.png"
            alt="Big Sis Attelia & Accessories">
        </div>

        <button id="menuIcon" aria-label="Open navigation"
        aria-expanded="false">
            <i class="fa-solid fa-bars"></i>
        </button>

        <nav class="nav" id="navLinks">

            <div class="dropdown">
                <button class="dropbtn">
                    Home
                    <i class="fa-solid fa-chevron-down"></i>
                </button>

                <div class="dropdown-content">
                    <a href="#home">Welcome</a>
                    <a href="#featured">Featured Products</a>
                </div>

            </div>

            <div class="dropdown">
                <button class="dropbtn">About
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="dropdown-content">
                    <a href="#story">Our Story</a>
                    <a href="#mission">Our Mission</a>
                </div>
            </div>

            <div class="dropdown">
                <button class="dropbtn">Services
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="dropdown-content">
                    <a href="#fashion">Fashion</a>
                    <a href="#accessories">Accessories</a>
                </div>
            </div>

            <div class="dropdown">
                <button class="dropbtn">Contact
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="dropdown-content">
                    <a href="#contact">Contact Us</a>
                    <a href="#location">Our Location</a>
                </div>
            </div>

        </nav>

    </header>
    
<main>

    <section class="hero" id="home">

        <div class="hero-content">
            <p class="welcome-text">WELCOME TO OUR ONLINE STORE</p>

            <h1>
                Style That Speaks.
                <br>
                Elegance That Lasts.
            </h1>

            <p>
                Discover beautiful fashion pieces and
                accessories designed to make you look
                good and feel confident.
            </p>

            <a href="#featured" class="shop-btn">
                Explore Our Collection
            </a>
        </div>

    </section>


    <section class="about" id="story">

        <h2>Welcome to Big Sis Attelia & Accessories</h2>

        <p>
            Big Sis Atelia & Accessories is your destination
            for fashionable Ready To Wear clothing and beautiful accessories.

            We believe that everyone deserves to look stylish,
            feel confident and express their personality.
        </p>

    </section>

    <section class="categories" id="featured">

        <h2>Explore Our Collections</h2>

        <p class="section-intro">
            Find your favourite styles and accessories.
        </p>

        <div class="category-container">

            <div class="category-card" id="fashion">

                <div class="category-image fashion-image">
                    <i class="fa-solid fa-shirt"></i>
                </div>

                <h3>Fashion Collection</h3>

                <p>
                    Discover stylish outfits for every occasion.
                </p>

                <a href="#contact">Shop Fashion</a>

            </div>


            <div class="category-card" id="accessories">

                <div class="category-image accessories-image">
                    <i class="fa-solid fa-bag-shopping"></i>
                </div>

                <h3>Accessories</h3>

                <p>
                    Complete your look with beautiful accessories.
                </p>

                <a href="#contact">Shop Accessories</a>

            </div>

        </div>

    </section>

<!-- PRODUCT CATALOGUE -->
<section class="products" id="products">

    <h2>Shop Our Collection</h2>

    <p class="products-intro">
        Discover beautiful fashion and accessories
        selected just for you.
    </p>

    <div class="product-grid">

        <!--Beautiful fashionable neck pieces  -->
        <div class="product-card">
            <img src="images/4a2245bc-8a51-4914-8e11-81b424de2da9.JPG"
                 alt="Beautiful fashionable neck pieces">

            <h3>Elegant Dress</h3>
            <p class="product-price">₦25,000</p>

            <a class="order-btn"
               href="https://wa.me/2349161019124?text=Hello%2C%20I%20want%20to%20order%20the%20Elegant%20Dress"
               target="_blank" rel="noopener noreferrer">
                Order on WhatsApp
            </a>
        </div>

        <!-- Classic Handbag -->
        <div class="product-card">
            <img src="images/5866f987-27c8-4b33-bfdf-44bede6a7f66.JPG"
                 alt="Classic Handbag">

            <h3>Classic Handbag</h3>
            <p class="product-price">₦18,000</p>

            <a class="order-btn"
               href="https://wa.me/2349161019124?text=Hello%2C%20I%20want%20to%20order%20the%20Classic%20Handbag"
               target="_blank" rel="noopener noreferrer">
                Order on WhatsApp
            </a>
        </div>

        <!-- Fashionable Heels -->
        <div class="product-card">
            <img src="images/31430a26-787a-4d8a-9749-a9ec393081e2.JPG"
                 alt="Fashionable Heels">

            <h3>Fashionable Heels</h3>
            <p class="product-price">₦22,000</p>

            <a class="order-btn"
               href="https://wa.me/2349161019124?text=Hello%2C%20I%20want%20to%20order%20the%20Fashionable%20Heels"
               target="_blank" rel="noopener noreferrer">
                Order on WhatsApp
            </a>
        </div>

    </div>

</section>

<!-- HOW TO ORDER SECTION -->
<section id="how-to-order" class="how-to-order">
    <h2>How to Order</h2>
    <p class="order-intro">
        Shopping with Big Sis Attelia & Accessories is easy!
        Follow these simple steps to place your order.
    </p>

    <div class="order-steps">
        <div class="order-step">
            <h3>1. Choose Your Item</h3>
            <p>Browse our collection and select the fashion item or accessory you love.</p>
        </div>

        <div class="order-step">
            <h3>2. Contact Us</h3>
            <p>Click the Order on WhatsApp button below your chosen product.</p>
        </div>

        <div class="order-step">
            <h3>3. Confirm Your Order</h3>
            <p>Send us the product name and confirm availability, price and delivery details.</p>
        </div>

        <div class="order-step">
            <h3>4. Receive Your Order</h3>
            <p>We will guide you through payment and delivery arrangements.</p>
        </div>
    </div>

    <a class="order-contact"
       href="https://wa.me/2349161019124"
       target="_blank"
       rel="noopener noreferrer">
       Chat With Us on WhatsApp
    </a>
</section>

</section>

    <section class="mission" id="mission">

        <h2>Our Mission</h2>

        <p>
            To make fashion accessible, beautiful,
            confidence and inspiring for everyone.
        </p>

    </section>


    <section class="contact" id="contact">

        <h2>Ready to Shop?</h2>

        <p>
            We would love to help you find something beautiful.
        </p>

        <a href="#location" class="contact-btn">
            Contact Our Online store
        </a>

    </section>

    <section class="location" id="location">

        <h2>Visit or Contact Us</h2>

        <p>
            Big Sis Attelia & Accessories
        </p>

        <p>
            We look forward to serving you
        </p>
        <table>
    <tr>
        <th>Company</th>
        <th>Contact</th>
        <th>whatsapp</th>
        <th>Tiktok</th>
        <th>country</th>
    </tr>
    <tr>
        <td>Big Sis Attelia</td>
        <td>Bleh Chris</td>
        <td>09161019124</td>
        <td>@Big sis fashion</td>
        <td>Nigeria</td>
    </tr>
    <tr>
        <td></td>
        <td></td>
        <td></td>
    </tr>
</table>

    </section>

</main>


    <script src="style 1.js"></script>

</body>
</html>
python\Big sis Atellia & Acessories\images\5866f987-27c8-4b33-bfdf-44bede6a7f66.JPG
C:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\images\31430a26-787a<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Big Sis Attelia & Accessories</title>

    <link rel="stylesheet" href="style3.css">

    <link rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

</head>

<body>

    <header>

        <div class="Logo">
            <img src="Logo.png"
            alt="Big Sis Attelia & Accessories">
        </div>

        <button id="menuIcon" aria-label="Open navigation"
        aria-expanded="false">
            <i class="fa-solid fa-bars"></i>
        </button>

        <nav class="nav" id="navLinks">

            <div class="dropdown">
                <button class="dropbtn">
                    Home
                    <i class="fa-solid fa-chevron-down"></i>
                </button>

                <div class="dropdown-content">
                    <a href="#home">Welcome</a>
                    <a href="#featured">Featured Products</a>
                </div>

            </div>

            <div class="dropdown">
                <button class="dropbtn">About
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="dropdown-content">
                    <a href="#story">Our Story</a>
                    <a href="#mission">Our Mission</a>
                </div>
            </div>

            <div class="dropdown">
                <button class="dropbtn">Services
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="dropdown-content">
                    <a href="#fashion">Fashion</a>
                    <a href="#accessories">Accessories</a>
                </div>
            </div>

            <div class="dropdown">
                <button class="dropbtn">Contact
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
                <div class="dropdown-content">
                    <a href="#contact">Contact Us</a>
                    <a href="#location">Our Location</a>
                </div>
            </div>

        </nav>

    </header>
    
<main>

    <section class="hero" id="home">

        <div class="hero-content">
            <p class="welcome-text">WELCOME TO OUR ONLINE STORE</p>

            <h1>
                Style That Speaks.
                <br>
                Elegance That Lasts.
            </h1>

            <p>
                Discover beautiful fashion pieces and
                accessories designed to make you look
                good and feel confident.
            </p>

            <a href="#featured" class="shop-btn">
                Explore Our Collection
            </a>
        </div>

    </section>


    <section class="about" id="story">

        <h2>Welcome to Big Sis Attelia & Accessories</h2>

        <p>
            Big Sis Atelia & Accessories is your destination
            for fashionable Ready To Wear clothing and beautiful accessories.

            We believe that everyone deserves to look stylish,
            feel confident and express their personality.
        </p>

    </section>

    <section class="categories" id="featured">

        <h2>Explore Our Collections</h2>

        <p class="section-intro">
            Find your favourite styles and accessories.
        </p>

        <div class="category-container">

            <div class="category-card" id="fashion">

                <div class="category-image fashion-image">
                    <i class="fa-solid fa-shirt"></i>
                </div>

                <h3>Fashion Collection</h3>

                <p>
                    Discover stylish outfits for every occasion.
                </p>

                <a href="#contact">Shop Fashion</a>

            </div>


            <div class="category-card" id="accessories">

                <div class="category-image accessories-image">
                    <i class="fa-solid fa-bag-shopping"></i>
                </div>

                <h3>Accessories</h3>

                <p>
                    Complete your look with beautiful accessories.
                </p>

                <a href="#contact">Shop Accessories</a>

            </div>

        </div>

    </section>

<!-- PRODUCT CATALOGUE -->
<section class="products-section" id="products">

    <h2>Shop Our Collection</h2>
    <p class="products-intro">
        Discover beautiful fashion and accessories
        selected just for you.
    </p>

    <div class="product-grid">

        <!-- Product 1 -->
        <div class="product-card">
            <img src="images/4a2245bc-8a51-4914-8e11-81b424de2da9.JPG"
                 alt="Elegant women's dress">

            <h3>Elegant Dress</h3>
            <p class="product-price">₦25,000</p>

            <a class="order-btn"
               href="https://wa.me/2349161019124?text=Hello%2C%20I%20want%20to%20order%20the%20Elegant%20Dress"
               target="_blank">
                Order on WhatsApp
            </a>
        </div>

        <!-- Product 2 -->
        <div class="product-card">
            <img src="images/5866f987-27c8-4b33-bfdf-44bede6a7f66.JPG"
                 alt="fashion bracelet">

            <h3>Classic Handbag</h3>
            <p class="product-price">₦18,000</p>

            <a class="order-btn"
               href="https://wa.me/2349161019124?text=Hello%2C%20I%20want%20to%20order%20the%20Classic%20Handbag"
               target="_blank">
                Order on WhatsApp
            </a>
        </div>

        <!-- Product 3 -->
        <div class="product-card">
            <img src="images/images/31430a26-787a-4d8a-9749-a9ec393081e2.JPG"
                 alt="Women's fashionable facinators">

            <h3>Fashionable Heels</h3>
            <p class="product-price">₦22,000</p>

            <a class="order-btn"
               href="https://wa.me/2349161019124?text=Hello%2C%20I%20want%20to%20order%20the%20Fashionable%20Heels"
               target="_blank"> rel="noopener">
                Order on WhatsApp
            </a>
        </div>

    </div>

    <a class="whatsapp-contact"
       href="https://wa.me/2349161019124?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20your%20products"
       target="_blank">
        Chat With Us on WhatsApp
    </a>

</section>

<section class="products" id="products">
    <h2>Our Featured Collection</h2>
    <p class="section-intro">
        Discover stylish fashion pieces and beautiful accessories.
    </p>

    <div class="product-grid">

        <div class="product-card">
            <img src="c:\Users\Agent 1\Downloads\31430a26-787a-4d8a-9749-a9ec393081e2.JPG"
                 alt="Elegant ready to wear dresses">
            <h3>Elegant Dress</h3>
            <p class="price">₦20,000</p>
            <a href="#contact" class="order-button">Order Now</a>
        </div>

        <div class="product-card">
            <img src="c:\Users\Agent 1\Downloads\4a2245bc-8a51-4914-8e11-81b424de2da9.JPG"
                 alt="Fashion bracelet & neck pieces">
            <h3>Fashion bracelet & neck pieces</h3>
            <p class="price">₦8,000</p>
            <a href="#contact" class="order-button">Order Now</a>
        </div>

        <div class="product-card">
            <img src="c:\Users\Agent 1\Downloads\5866f987-27c8-4b33-bfdf-44bede6a7f66.JPG"
                 alt="Beautiful facinators & Accessories">
            <h3>Beautiful facinators & Accessories</h3>
            <p class="price">₦10,000</p>
           <a href="https://wa.me/2349161019124?text=Hello%20Big%20Sis%20Attelia,%20I%20want%20to%20order%20the%20Elegant%20Dress."
   class="order-button" target="_blank" rel="noopener">
   Order on WhatsApp
</a>
        </div>

    </div>
</section>

    <section class="mission" id="mission">

        <h2>Our Mission</h2>

        <p>
            To make fashion accessible, beautiful,
            confidence and inspiring for everyone.
        </p>

    </section>


    <section class="contact" id="contact">

        <h2>Ready to Shop?</h2>

        <p>
            We would love to help you find something beautiful.
        </p>

        <a href="#location" class="contact-btn">
            Contact Our Online store
        </a>

    </section>

    <section class="location" id="location">

        <h2>Visit or Contact Us</h2>

        <p>
            Big Sis Attelia & Accessories
        </p>

        <p>
            We look forward to serving you
        </p>
        <table>
    <tr>
        <th>Company</th>
        <th>Contact</th>
        <th>whatsapp</th>
        <th>Tiktok</th>
        <th>country</th>
    </tr>
    <tr>
        <td>Big Sis Attelia</td>
        <td>Bleh Chris</td>
        <td>09161019124</td>
        <td>@Big sis fashion</td>
        <td>Nigeria</td>
    </tr>
    <tr>
        <td></td>
        <td></td>
        <td></td>
    </tr>
</table>

    </section>

</main>


    <script src="style 1.js"></script>

</body>
</html>
-4d8a-9749-a9ec393081e2.JPGC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\python class.code-workspace
[index.html](https://github.com/user-attachments/files/36589301/index.html)
