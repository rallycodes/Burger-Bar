document.addEventListener("DOMContentLoaded", function () {
  // Get URL parameters to determine which item to display
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get("category") || "burger";
  const itemId = urlParams.get("id") || "classic-bigboy";

  // Menu data (same structure as menu.js)
  const menuData = {
    burger: {
      title: "signature",
      icon: "cow-silhouette.png",
      items: [
        {
          id: "junior-bigboy",
          image: "JUNIOR-BIGBOY.png",
          title: "junior bigboy",
          description:
            "Cheddar Cheese, Lettuce, Tomato, Onion, Pickles, Ketchup, Mustard, Sesame Seed Bun, Beef Patty",
          price: "5.79",
          fullDescription:
            "Our Junior Bigboy is perfect for those with a smaller appetite. It features a juicy beef patty topped with melted cheddar cheese, fresh lettuce, ripe tomato, onion, and pickles, all dressed with ketchup and mustard on a toasted sesame seed bun.",
          nutrition: {
            calories: "520",
            protein: "24",
            carbs: "38",
            fat: "28",
            sodium: "780",
            fiber: "2",
          },
          badge: "",
        },
        {
          id: "classic-bigboy",
          image: "CLASSIC-BIG-BOY.png",
          title: "classic bigboy",
          description:
            "Bacon, Cheddar Cheese, Lettuce, Tomato, Grilled Onion, House Sauce, Beef Patty, Sesame Seed Bun",
          price: "6.29",
          fullDescription:
            "Our signature Classic Bigboy features a juicy beef patty topped with crispy bacon, melted cheddar cheese, fresh lettuce, ripe tomato, and grilled onions. All served on a toasted sesame seed bun with our secret house sauce. A perfect balance of flavors that has made this burger a customer favorite since day one.",
          nutrition: {
            calories: "680",
            protein: "32",
            carbs: "45",
            fat: "38",
            sodium: "980",
            fiber: "3",
          },
          badge: "Bestseller",
        },
        {
          id: "super-bigboy",
          image: "SUPER-BIG-BOY.png",
          title: "super bigboy",
          description:
            "Double Patties, Double Cheddar, Grilled Onion, Pickles, Lettuce, House Sauce, Ketchup, Sesame Seed Bun",
          price: "8.59",
          fullDescription:
            "For those with a serious appetite, our Super Bigboy comes with double beef patties, double cheddar cheese, grilled onions, pickles, and fresh lettuce. Topped with our house sauce and ketchup on a toasted sesame seed bun, this burger is sure to satisfy even the hungriest customers.",
          nutrition: {
            calories: "920",
            protein: "48",
            carbs: "52",
            fat: "58",
            sodium: "1240",
            fiber: "3",
          },
          badge: "Double Patty",
        },
        {
          id: "best-cheese-burger",
          image: "THE-BEST-CHEESE-BURGER.png",
          title: "the best cheese burger",
          description:
            "Cheddar Cheese, Lettuce, Tomato, Onion, House Sauce, Beef Patty, Sesame Seed Bun",
          price: "6.99",
          fullDescription:
            "Our Best Cheese Burger lives up to its name with premium cheddar cheese melted over a juicy beef patty. Topped with fresh lettuce, tomato, onion, and our special house sauce, all on a toasted sesame seed bun. A cheese lover's dream come true.",
          nutrition: {
            calories: "650",
            protein: "30",
            carbs: "42",
            fat: "36",
            sodium: "920",
            fiber: "2",
          },
          badge: "",
        },
        {
          id: "bbq-bacon-cheese-burger",
          image: "BBQ-BACON-CHEESE-BURGER.png",
          title: "bbq bacon cheese burger",
          description:
            "BBQ Sauce, Bacon, Cheddar Cheese, Grilled Onion, Beef Patty, Sesame Seed Bun",
          price: "7.29",
          fullDescription:
            "Our BBQ Bacon Cheese Burger combines smoky BBQ sauce with crispy bacon, melted cheddar cheese, and grilled onions. All on top of a juicy beef patty and served on a toasted sesame seed bun. A perfect blend of sweet, smoky, and savory flavors.",
          nutrition: {
            calories: "710",
            protein: "34",
            carbs: "48",
            fat: "42",
            sodium: "1050",
            fiber: "2",
          },
          badge: "Popular",
        },
        {
          id: "meatless-burger",
          image: "MEATLESS-BURGER.png",
          title: "meatless burger",
          description:
            "Plant-based Patty, Vegan Cheese, Lettuce, Tomato, Onion, Vegan Sauce, Vegan Bun",
          price: "7.99",
          fullDescription:
            "Our Meatless Burger is perfect for vegetarians and vegans, featuring a delicious plant-based patty topped with vegan cheese, fresh lettuce, tomato, onion, and our special vegan sauce. Served on a vegan-friendly bun, this burger proves that plant-based can be just as tasty.",
          nutrition: {
            calories: "580",
            protein: "22",
            carbs: "62",
            fat: "28",
            sodium: "820",
            fiber: "8",
          },
          badge: "Vegan",
        },
      ],
    },
    chicken: {
      title: "chicken",
      icon: "orpington-chicken.png",
      items: [
        {
          id: "spicy-chicken-burger",
          image: "SPICY-CHICKEN-BURGER.png",
          title: "spicy chicken burger",
          description:
            "Spicy Chicken Patty, Lettuce, Tomato, Spicy Mayo, Brioche Bun",
          price: "4.59",
          fullDescription:
            "Our Spicy Chicken Burger brings the heat with a perfectly seasoned spicy chicken patty, fresh lettuce, tomato, and spicy mayo, all served on a soft brioche bun. A fiery twist on a classic favorite.",
          nutrition: {
            calories: "550",
            protein: "28",
            carbs: "48",
            fat: "26",
            sodium: "890",
            fiber: "3",
          },
          badge: "Spicy",
        },
        {
          id: "dolly-chicken-sandwich",
          image: "THE-DOLLY-CHICKEN.png",
          title: "the dolly chicken sandwich",
          description:
            "Crispy Chicken Breast, Lettuce, Pickles, Special Sauce, Brioche Bun",
          price: "5.69",
          fullDescription:
            "Named after our founder's favorite chicken, The Dolly Chicken Sandwich features a premium crispy chicken breast fillet, fresh lettuce, crunchy pickles, and our special sauce, all served on a soft brioche bun. Simple yet incredibly delicious.",
          nutrition: {
            calories: "620",
            protein: "32",
            carbs: "52",
            fat: "30",
            sodium: "920",
            fiber: "2",
          },
          badge: "Bestseller",
        },
        {
          id: "korean-chicken-burger",
          image: "KOREAN-CHICKEN-BURGER.png",
          title: "korean chicken burger",
          description:
            "Korean Glazed Chicken, Kimchi Slaw, Gochujang Mayo, Brioche Bun",
          price: "6.19",
          fullDescription:
            "Our Korean Chicken Burger brings international flavors with a Korean-glazed crispy chicken fillet, topped with kimchi slaw and gochujang mayo, all served on a soft brioche bun. A perfect fusion of Korean and American flavors.",
          nutrition: {
            calories: "640",
            protein: "30",
            carbs: "56",
            fat: "32",
            sodium: "980",
            fiber: "3",
          },
          badge: "New",
        },
        {
          id: "crispy-fish-burger",
          image: "CRISPY-FISH-BURGER.png",
          title: "crispy fish burger",
          description: "Crispy Fish Fillet, Lettuce, Tartar Sauce, Brioche Bun",
          price: "5.99",
          fullDescription:
            "Our Crispy Fish Burger features a golden-fried fish fillet, fresh lettuce, and tangy tartar sauce, all served on a soft brioche bun. A delicious seafood option for those looking for something different.",
          nutrition: {
            calories: "580",
            protein: "24",
            carbs: "54",
            fat: "28",
            sodium: "840",
            fiber: "2",
          },
          badge: "",
        },
      ],
    },
  };

  // Find the selected item
  let selectedCategory = menuData[category];
  if (!selectedCategory) {
    selectedCategory = menuData["burger"]; // Default to burger if category not found
  }

  let selectedItem = selectedCategory.items.find((item) => item.id === itemId);
  if (!selectedItem) {
    selectedItem = selectedCategory.items[0]; // Default to first item if id not found
  }

  // Update page title
  document.title = `${selectedItem.title.charAt(0).toUpperCase() + selectedItem.title.slice(1)} - The Burger Bar`;

  // Update breadcrumb
  const breadcrumb = document.querySelector(".breadcrumb");
  breadcrumb.innerHTML = `
    <a href="index.html">Home</a>
    <span class="separator">/</span>
    <a href="index.html#menu">Menu</a>
    <span class="separator">/</span>
    <a href="index.html#${category}">${selectedCategory.title.charAt(0).toUpperCase() + selectedCategory.title.slice(1)}</a>
    <span class="separator">/</span>
    <span class="current">${selectedItem.title.charAt(0).toUpperCase() + selectedItem.title.slice(1)}</span>
  `;

  // Update product card
  const productImage = document.querySelector(".product-image img");
  productImage.src = selectedItem.image;
  productImage.alt = selectedItem.title;

  const productBadge = document.querySelector(".product-badge");
  if (selectedItem.badge) {
    productBadge.textContent = selectedItem.badge;
    productBadge.style.display = "block";
  } else {
    productBadge.style.display = "none";
  }

  document.querySelector(".product-category").textContent =
    selectedCategory.title.charAt(0).toUpperCase() +
    selectedCategory.title.slice(1);
  document.querySelector(".product-title").textContent =
    selectedItem.title.charAt(0).toUpperCase() + selectedItem.title.slice(1);
  document.querySelector(".product-price").textContent =
    `$${selectedItem.price}`;
  document.querySelector(".product-description").textContent =
    selectedItem.fullDescription;

  // Update nutrition information
  const nutritionItems = document.querySelectorAll(".nutrition-item");
  nutritionItems[0].querySelector("span:last-child").textContent =
    `${selectedItem.nutrition.calories} kcal`;
  nutritionItems[1].querySelector("span:last-child").textContent =
    `${selectedItem.nutrition.protein}g`;
  nutritionItems[2].querySelector("span:last-child").textContent =
    `${selectedItem.nutrition.carbs}g`;
  nutritionItems[3].querySelector("span:last-child").textContent =
    `${selectedItem.nutrition.fat}g`;
  nutritionItems[4].querySelector("span:last-child").textContent =
    `${selectedItem.nutrition.sodium}mg`;
  nutritionItems[5].querySelector("span:last-child").textContent =
    `${selectedItem.nutrition.fiber}g`;

  // Update add to cart button
  const addToCartBtn = document.querySelector(".add-to-cart-btn");
  addToCartBtn.innerHTML = `<i class="fas fa-shopping-bag"></i> Add to Cart - $${selectedItem.price}`;

  // Generate related products
  const relatedGrid = document.querySelector(".related-grid");
  relatedGrid.innerHTML = "";

  // Get 4 related items (excluding the current item)
  const relatedItems = selectedCategory.items
    .filter((item) => item.id !== selectedItem.id)
    .slice(0, 4);

  // If we don't have enough items in the current category, add some from other categories
  if (relatedItems.length < 4) {
    for (const catKey in menuData) {
      if (catKey !== category) {
        const additionalItems = menuData[catKey].items.slice(
          0,
          4 - relatedItems.length,
        );
        relatedItems.push(...additionalItems);
        if (relatedItems.length >= 4) break;
      }
    }
  }

  // Create related item elements
  relatedItems.forEach((item) => {
    const relatedItem = document.createElement("div");
    relatedItem.className = "related-item";
    relatedItem.innerHTML = `
      <div class="related-image">
        <img src="${item.image}" alt="${item.title}" />
      </div>
      <div class="related-details">
        <h3 class="related-title">${item.title.charAt(0).toUpperCase() + item.title.slice(1)}</h3>
        <div class="related-price">$${item.price}</div>
        <button class="related-btn" data-category="${category}" data-id="${item.id}">View Item</button>
      </div>
    `;
    relatedGrid.appendChild(relatedItem);
  });

  // Add event listeners to related product buttons
  document.querySelectorAll(".related-btn").forEach((button) => {
    button.addEventListener("click", function () {
      const itemCategory = this.getAttribute("data-category");
      const itemId = this.getAttribute("data-id");
      window.location.href = `view-card.html?category=${itemCategory}&id=${itemId}`;
    });
  });

  // Quantity selector functionality
  window.incrementQuantity = function () {
    const input = document.querySelector(".quantity-input");
    const currentValue = parseInt(input.value);
    input.value = currentValue + 1;
    updatePrice();
  };

  window.decrementQuantity = function () {
    const input = document.querySelector(".quantity-input");
    const currentValue = parseInt(input.value);
    if (currentValue > 1) {
      input.value = currentValue - 1;
      updatePrice();
    }
  };

  window.updatePrice = function () {
    const basePrice = parseFloat(selectedItem.price);
    const quantity = parseInt(document.querySelector(".quantity-input").value);
    let additionalPrice = 0;

    // Check patty options
    if (document.getElementById("chicken").checked) {
      additionalPrice += 1.0;
    } else if (document.getElementById("veggie").checked) {
      additionalPrice += 1.5;
    }

    // Check extras
    if (document.getElementById("extra-cheese").checked) {
      additionalPrice += 0.75;
    }
    if (document.getElementById("extra-bacon").checked) {
      additionalPrice += 1.25;
    }
    if (document.getElementById("avocado").checked) {
      additionalPrice += 1.5;
    }
    if (document.getElementById("fried-egg").checked) {
      additionalPrice += 1.0;
    }

    const totalPrice = (basePrice + additionalPrice) * quantity;
    document.querySelector(".add-to-cart-btn").innerHTML =
      `<i class="fas fa-shopping-bag"></i> Add to Cart - $${totalPrice.toFixed(2)}`;
  };

  // Add event listeners to all customization options
  document
    .querySelectorAll('input[type="radio"], input[type="checkbox"]')
    .forEach((input) => {
      input.addEventListener("change", updatePrice);
    });

  // Add to cart functionality
  document
    .querySelector(".add-to-cart-btn")
    .addEventListener("click", function () {
      const quantity = document.querySelector(".quantity-input").value;
      const patty = document.querySelector('input[name="patty"]:checked').id;

      // Get selected extras
      const extras = [];
      document
        .querySelectorAll('input[name="extra"]:checked')
        .forEach((extra) => {
          extras.push(extra.id);
        });

      // Get selected sauces
      const sauces = [];
      document
        .querySelectorAll('input[name="sauce"]:checked')
        .forEach((sauce) => {
          sauces.push(sauce.id);
        });

      // In a real application, you would send this data to a cart system
      // For this demo, we'll just show an alert
      alert(
        `Added to cart: ${quantity} ${selectedItem.title}(s) with ${patty} patty, extras: ${extras.join(", ") || "none"}, sauces: ${sauces.join(", ") || "none"}`,
      );

      // Update cart count (for demo purposes)
      const mobileCartCount = document.querySelector(".mobile-cart .addnum");
      const currentCount = parseInt(cartCount.textContent);
      const newCount = currentCount + parseInt(quantity);
      cartCount.textContent = newCount;
      mobileCartCount.textContent = newCount;
    });
});
