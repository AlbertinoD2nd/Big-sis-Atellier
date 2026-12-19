[style3.css](https://github.com/user-attachments/files/36590754/style3.css)
[index.html](https://github.com/user-attachments/files/36590738/index.html)
C:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\index.htmlC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\style3.cssC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\style 1.jsC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\python class.code-workspaceC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\Logo.pngC:\Users\Agent 1\Desktop\everything on python\Big sis Atellia & Acessories\images\4a2245b* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #F5E6D3;
    color: #57351F;
}


header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 30px;
    background-color: #F5E6D3;
    min-height: 100px;
    position: relative;
    box-shadow: 0 2px 8px rgba(0,0,0,0.12);
}


.Logo img {
    width: 180px;
    height: auto;
    max-width: 100%;
    object-fit: contain;
    display: block;
    border: none;
    border-radius: 0;
}



.nav {
    display: flex;
    align-items: center;
    gap: 15px;
}



.dropdown {
    position: relative;
}

.dropbtn {
    background-color: transparent;
    color: #57351F;
    padding: 12px 15px;
    border: none;
    cursor: pointer;
    font-size: 16px;
    font-weight: bold;
}

.dropbtn:hover {
    color: #A66B38;
}

.dropbtn i {
    margin-left: 5px;
    font-size: 12px;
}


.dropdown-content {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    min-width: 190px;
    background-color: #FFF9F1;
    box-shadow: 0 5px 12px rgba(0,0,0,0.15);
    border-radius: 8px;
    z-index: 1000;
    overflow: hidden;
}

.dropdown-content a {
    display: block;
    padding: 13px 16px;
    color: #57351F;
    text-decoration: none;
    font-size: 14px;
}

.dropdown.open .dropdown-content {
    display: block;
}

.dropdown-content a:hover {
    background-color: #E8D1B5;
}



.dropdown.open .dropdown-content {
    display: block;
}



#menuIcon {
    display: none;
    background: none;
    border: none;
    color: #57351F;
    font-size: 25px;
    cursor: pointer;
}

/* HOW TO ORDER SECTION */
.how-to-order {
    background-color: #f3e8d8;
    padding: 50px 20px;
    text-align: center;
    color: #4b2e20;
}

.how-to-order h2 {
    font-size: 30px;
    margin-bottom: 15px;
}

.order-intro {
    max-width: 650px;
    margin: 0 auto 30px;
    line-height: 1.7;
}

.order-steps {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    max-width: 900px;
    margin: auto;
}

.order-step {
    background: #fffaf3;
    padding: 25px;
    border-radius: 10px;
    box-shadow: 0 3px 10px rgba(0,0,0,0.08);
}

.order-step h3 {
    margin-bottom: 10px;
}

.order-step p {
    line-height: 1.6;
}

.order-contact {
    display: inline-block;
    margin-top: 30px;
    padding: 14px 25px;
    background: #5b3827;
    color: white;
    text-decoration: none;
    border-radius: 6px;
}

.order-contact:hover {
    background: #8b5e3c;
}

@media (max-width: 600px) {
    .order-steps {
        grid-template-columns: 1fr;
    }
}




@media (max-width: 768px) {

    header {
        padding: 10px 15px;
        min-height: 80px;
    }

    .Logo img {
        width: 125px;
    }

    #menuIcon {
        display: block;
    }

    .nav {
        display: none;
        flex-direction: column;
        align-items: stretch;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background-color: #F5E6D3;
        padding: 15px;
        gap: 5px;
        box-shadow: 0 5px 10px rgba(0,0,0,0.15);
        z-index: 999;
    }

    .nav.active {
        display: flex;
    }

    .dropdown {
        width: 100%;
    }

    .dropbtn {
        width: 100%;
        text-align: left;
    }

    .dropdown-content {
        position: static;
        width: 100%;
        box-shadow: none;
        background-color: #EEDDC8;
    }
}

/* ==========================
   HOMEPAGE WELCOME BANNER
========================== */

.hero {
    min-height: 450px;
    background: linear-gradient(
        rgba(55, 34, 20, 0.65),
        rgba(55, 34, 20, 0.65)
    ),
    url("https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600")
    center/cover no-repeat;

    display: flex;
    align-items: center;
    padding: 60px;
    color: white;
}

.hero-content {
    max-width: 600px;
}

.welcome-text {
    color: #E8C9A6;
    letter-spacing: 3px;
    font-weight: bold;
    font-size: 14px;
}

.hero h1 {
    font-size: 48px;
    margin: 20px 0;
    line-height: 1.2;
}

.hero-content p {
    font-size: 17px;
    line-height: 1.7;
    margin: 15px 0;
    border: none;
    padding: 0;
}

.shop-btn,
.contact-btn {
    display: inline-block;
    background-color: #A66B38;
    color: white;
    padding: 15px 25px;
    margin-top: 15px;
    text-decoration: none;
    border-radius: 5px;
    font-weight: bold;
}

.shop-btn:hover,
.contact-btn:hover {
    background-color: #57351F;
}


/* ==========================
   ABOUT SECTION
========================== */

.about {
    padding: 65px 25px;
    text-align: center;
    background-color: #FFF9F1;
}

.about h2,
.categories h2,
.mission h2,
.contact h2,
.location h2 {
    color: #57351F;
    font-size: 30px;
    margin-bottom: 20px;
}

.about p,
.mission p,
.contact p,
.location p {
    max-width: 700px;
    margin: 0 auto 15px;
    line-height: 1.8;
    font-size: 16px;
}


/* ==========================
   SHOPPING CATEGORIES
========================== */

.categories {
    padding: 65px 30px;
    text-align: center;
}

.section-intro {
    margin-bottom: 35px;
}

.category-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
    max-width: 900px;
    margin: auto;
}

.category-card {
    background-color: #FFF9F1;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.category-image {
    height: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #E8D1B5;
    border-radius: 10px;
    font-size: 65px;
    color: #57351F;
    margin-bottom: 20px;
}

.category-card h3 {
    color: #57351F;
    margin-bottom: 12px;
}

.category-card p {
    font-size: 15px;
    line-height: 1.6;
    border: none;
    padding: 0;
    margin: 10px 0;
}

.category-card a {
    display: inline-block;
    background-color: #57351F;
    color: white;
    text-decoration: none;
    padding: 12px 20px;
    border-radius: 5px;
    margin-top: 10px;
}


/* ==========================
   MISSION SECTION
========================== */

.mission {
    text-align: center;
    padding: 65px 25px;
    background-color: #E8D1B5;
}


/* ==========================
   CONTACT SECTION
========================== */

.contact {
    text-align: center;
    padding: 65px 25px;
    background-color: #FFF9F1;
}


/* ==========================
   LOCATION SECTION
========================== */

.location {
    text-align: center;
    padding: 45px 20px;
    background-color: #57351F;
    color: white;
}

.location h2 {
    color: #F5E6D3;
}


/* ==========================
   MOBILE HOMEPAGE DESIGN
========================== */

@media (max-width: 768px) {

    .hero {
        min-height: 380px;
        padding: 30px 20px;
    }

    .hero h1 {
        font-size: 34px;
    }

    .category-container {
        grid-template-columns: 1fr;
    }

    .about h2,
    .categories h2,
    .mission h2,
    .contact h2,
    .location h2 {
        font-size: 25px;
    }

    /* PRODUCT CATALOGUE */

.products {
    padding: 60px 8%;
    background-color: #F5E6D3;
    text-align: center;
}

.products h2 {
    color: #57351F;
    font-size: 30px;
    margin-bottom: 10px;
}

.section-intro {
    color: #57351F;
    margin-bottom: 30px;
}

.product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 25px;
}

.product-card {
    background-color: white;
    padding: 10px;
    border-radius: 10px;
    box-shadow: 0 3px 10px rgba(0,0,0,0.1);
}

.product-card img {
    width: 100%;
    height: 230px;
    object-fit: cover;
    border-radius: 8px;
    padding: 10px;
}

.product-card h3 {
    color: #57351F;
    margin: 15px 0 8px;
}

.price {
    color: #8B5A2B;
    font-weight: bold;
    font-size: 18px;
}

.order-button {
    display: inline-block;
    background-color: #57351F;
    color: white;
    padding: 10px 20px;
    margin-top: 10px;
    border-radius: 5px;
    text-decoration: none;
}

.order-button:hover {
    background-color: #8B5A2B;
}
table, th, td{
    
    border: 1px solid black;
    border-radius: 3px;
    text-align: left;
    padding: 2px;
}
tr:nth-child(even){
    background-color: #dddd;
}


/* PRODUCT CATALOGUE */

.products-section {
    background-color: #F5E6D3;
    padding: 60px 20px;
    text-align: center;
}

.products-section h2 {
    color: #57351F;
    font-size: 32px;
    margin-bottom: 10px;
}

.products-intro {
    color: #57351F;
    margin-bottom: 35px;
}

.product-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    max-width: 1100px;
    margin: auto;
}

.product-card {
    background-color: white;
    border-radius: 12px;
    padding: 15px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.product-card img {
    width: 100%;
    height: 260px;
    object-fit: cover;
    border-radius: 8px;
}

.product-card h3 {
    color: #57351F;
    margin: 15px 0 8px;
}

.product-price {
    color: #8B5E3C;
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 15px;
}

.order-btn,
.whatsapp-contact {
    display: inline-block;
    background-color: #57351F;
    color: white;
    text-decoration: none;
    padding: 12px 18px;
    border-radius: 6px;
    margin-top: 8px;
}

.order-btn:hover,
.whatsapp-contact:hover {
    background-color: #8B5E3C;
}

.whatsapp-contact {
    margin-top: 35px;
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 768px) {
    .product-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 500px) {
    .product-grid {
        grid-template-columns: 1fr;
    }

    .products-section h2 {
        font-size: 26px;
    }
}

}



c-8a51-4914-8e11-81b424de2da9.JPG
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
