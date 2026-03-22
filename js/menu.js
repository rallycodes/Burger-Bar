document.addEventListener("DOMContentLoaded", function () {
  const menuLinks = document.querySelectorAll(".menulinks a");

  const menuSections = {
    burger: {
      title: "burger",
      icon: `<svg width="40px" version="1.1" id="_x32_" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <style type="text/css"> .st0{fill:#000000;} </style> <g> <path class="st0" d="M508.814,298.717c0,0-3.011-45.186-3.011-66.266c0-18.84-7.226-38.239-18.435-44.31 c-14.85-32.44-67.54-30.799-89.424-30.799c-25.605,0-82.032-1.538-106.88-1.538s-79.107-7.13-107.716-15.407 c-28.616-8.286-47.066-23.717-50.826-19.207c-3.761,4.524-11.297,9.798-21.836,8.285c21.836-8.285,20.33-31.619,17.32-34.63 c-3.012-3.012-15.065-3.768-26.354,9.783c6.772-12.802-6.031-30.113-12.802-33.881c-6.78-3.768-13.552-2.263-8.286,1.505 c5.274,3.769,8.286,20.331,0.757,27.111c0,0-23.342,14.3-27.858,17.319c-4.517,3.012-33.134,39.904-38.407,42.916 C9.79,162.608,0,167.874,0,170.894c0,3.012,11.296,25.971,17.319,25.971c6.023,0,53.081,5.648,82.446,7.911 c0,0,18.833,30.52,28.242,57.598c5.09,14.667,10.539,45.457,17.319,57.582c14.3,25.596,33.133,47.432,33.133,60.984 c0,13.559,0,43.672,0,43.672l-8.285,14.308c0,0,6.023,3.768,17.319,3.768c11.297,0,12.795-8.285,12.795-12.053 c0-3.761,0-56.467,0-56.467s-3.011-14.308-3.011-23.35c0-9.034,12.053-57.224,12.802-63.995c0,0,1.506,16.562,1.506,21.08 c0,0,35.1,12.165,53.089,13.957c30.114,3.011,51.201,9.042,94.874,4.517c35.323-3.649,63.294-24.497,63.294-24.497 s-3.02-14.308,0.749-21.836c6.022,42.167,40.661,71.532,40.661,73.786c0,2.263-5.313,70.058-5.313,70.058l-6.78,15.814 c0,0,2.302,3.736,13.599,3.736s15.057-6.779,15.057-15.057c0-8.285,15.057-79.068,15.814-84.334 c0.757-5.274-4.517-42.924-6.023-46.684c-1.179-2.956-0.048-51.895,0.502-76.407c6.509,21.884,7.282,57.756,5.665,68.719 c-3.386,22.959,6.022,45.178,6.022,45.178s3.012,7.528,7.529-9.034C514.837,309.257,508.814,298.717,508.814,298.717z"></path> </g> </g></svg>`,
      items: [
        {
          image: "/images/JUNIOR-BIGBOY.png",
          title: "junior bigboy",
          description: "Cheddar cheese, lettuce, tomato, onion, pickles, ketchup, mustard, sesame seed bun, beef patty",
          price: "5.79",
        },
        {
          image: "/images/CLASSIC-BIG-BOY.png",
          title: "classic bigboy",
          description: "Beef bacon, cheddar cheese, lettuce, tomato, grilled onion, house sauce, beef patty, sesame seed bun",
          price: "6.29",
        },
        {
          image: "/images/SUPER-BIG-BOY.png",
          title: "super bigboy",
          description: "Double patty, double cheddar, grilled onion, pickles, lettuce, house sauce, ketchup, sesame seed bun",
          price: "8.59",
        },
        {
          image: "/images/THE-BEST-CHEESE-BURGER.png",
          title: "cheese burger",
          description: "Cheddar cheese, lettuce, tomato, onion, house sauce, beef patty, sesame seed bun",
          price: "6.99",
        },
        {
          image: "/images/BBQ-BACON-CHEESE-BURGER.png",
          title: "bbq cheese burger",
          description: "BBQ sauce, beef bacon, cheddar cheese, grilled onion, beef patty, sesame seed bun",
          price: "7.29",
        },
        {
          image: "/images/MEATLESS-BURGER.png",
          title: "vegan burger",
          description: "Plant-based patty, vegan cheese, lettuce, tomato, onion, vegan sauce, vegan bun",
          price: "7.99",
        },
      ],
    },
    chicken: {
      title: "chicken",
      icon: `<svg width="40px" version="1.1" id="_x32_" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <style type="text/css"> .st0{fill:#000000;} </style> <g> <path class="st0" d="M78.131,72.577c1.653,0,3.267,0.03,4.836,0.05c1.415,0.03,2.785,0.04,4.126,0.04 c12.733,0,24.693,3.783,35.341,9.959c10.332-12.382,15.5-23.72,15.5-32.199c0-10.524-8.534-19.063-19.068-19.063 c-5.74,0-10.892,2.552-14.388,6.583c0.06-0.606,0.1-1.202,0.1-1.817c0-10.535-8.548-19.063-19.068-19.063 c-10.534,0-19.068,8.528-19.068,19.063c0,0.288,0.03,0.576,0.045,0.854c-3.028-2.512-6.925-4.031-11.159-4.031 c-9.652,0-17.485,7.834-17.485,17.474c0,6.513,3.654,15.102,11.875,26.372C59.605,73.46,69.037,72.577,78.131,72.577z"></path> <path class="st0" d="M34.455,166.909c0,0-11.602,12.571-27.076,42.545c-17.539,33.996,30.759,56.088,41.393,23.203 C55.936,210.537,39.295,166.423,34.455,166.909z"></path> <path class="st0" d="M33.601,150.477c-4.413-14.824-7.893-27.889-11.234-40.171c-6.578,7.038-13.504,15.895-20.797,27.105 c-8.191,12.609,17.926,11.209,26.123,11.596C29.748,149.108,31.715,149.634,33.601,150.477z"></path> <path class="st0" d="M499.146,138.862c-34.87-36.906-104.446-43.518-149.423,2.898c-48.238,49.812-36.448,108.8-95.738,108.8 c-59.289,0-94.283-49.326-100.097-94.284c0-7.069-1.112-13.86-3.198-20.224c-8.504-26.163-34.536-52.304-63.524-52.304 c-14.6,0-33.644-2.333-57.691,19.539c4.925,17.921,9.834,36.976,17.355,60.556c16.556,27.86,22.905,89.368,17.971,135.776 c-7.839,67.892,10.986,123.286,70.236,167.091c66.721,49.326,229.2,52.225,248.055-143.62c30.074,7.853,55.407-40.858,35.7-59.056 c39.873,18.398,80.751-33.997,44.088-58.441C513.647,214.29,523.809,164.963,499.146,138.862z M75.56,137.779 c-6.608,0-11.974-5.361-11.974-11.974c0-6.612,5.366-11.964,11.974-11.964c6.608,0,11.964,5.352,11.964,11.964 C87.524,132.418,82.168,137.779,75.56,137.779z M256.437,403.781c-32.497,0-60.417-10.306-82.424-25.17 c-22.037-14.874-38.266-34.195-47.911-52.781c-6.394-12.411-9.964-24.484-9.993-35.247c0-0.933,0.03-1.856,0.084-2.76l14.476,0.904 c-0.045,0.596-0.06,1.211-0.06,1.856c-0.014,5.56,1.5,12.758,4.682,20.582c3.157,7.804,7.938,16.274,14.203,24.574 c12.53,16.631,30.987,32.626,54.221,42.694c15.484,6.722,33.112,10.833,52.722,10.833c24.092,0,51.267-6.206,81.228-21.834 l6.706,12.867C312.629,396.87,283.056,403.781,256.437,403.781z"></path> </g> </g></svg>`,
      items: [
        {
          image: "/images/Fried-Chicken-Fast-Food-Transparent-PNG.png",
          title: "3 strips",
          description: "Spicy chicken fillet, lettuce, tomato, spicy mayo, brioche bun",
          price: "4.59",
        },
        {
          image: "/images/Fried-Chicken-Fast-Food-Transparent-PNG.png",
          title: "6 strips",
          description: "Crispy chicken fillet, lettuce, pickles, house sauce, brioche bun",
          price: "5.69",
        },
        {
          image: "/images/Fried-Chicken-Fast-Food-Transparent-PNG.png",
          title: "9 strips",
          description: "Korean glazed chicken, kimchi slaw, gochujang mayo, brioche bun",
          price: "6.19",
        },
        {
          image: "/images/Fried-Chicken-Fast-Food-Transparent-PNG.png",
          title: "3 chicken thighs",
          description: "Crispy chicken thighs, house sauce, lettuce, brioche bun",
          price: "5.99",
        },
        {
          image: "/images/Fried-Chicken-Fast-Food-Transparent-PNG.png",
          title: "6 chicken thighs",
          description: "Crispy chicken thighs, house sauce, lettuce, brioche bun",
          price: "5.99",
        },
        {
          image: "/images/Fried-Chicken-Fast-Food-Transparent-PNG.png",
          title: "9 chicken thighs",
          description: "Crispy chicken thighs, house sauce, lettuce, brioche bun",
          price: "5.99",
        },
      ],
    },
    "kids meals": {
      title: "kids meals",
      icon: `<svg fill="#000000" width="40px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 307.429 307.429" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M248.286,119.439l59.143-54.846l-14.858-14.592l-56.893,63.609c-4.115-1.638-8.516-3.176-13.185-4.6l48.447-66.076 L253.569,31.45l-43.979,74.077c-21.212-5.055-46.47-7.988-73.582-7.988c-0.222,0-0.44,0.002-0.662,0.002 c0.316,1.271,0.576,2.555,0.775,3.856c1.075,7.025,0.296,14.169-2.246,20.833c0.71-0.004,1.42-0.008,2.133-0.008 c22.362,0,43.095,2.189,60.155,5.922l-35.261,59.393c-7.983,0.607-16.317,0.932-24.895,0.932 c-58.221,0-105.418-14.83-105.418-33.125c0-16.203,37.04-29.689,85.97-32.557c1.504-6.117,1.785-13.176-1.225-20.038 c-0.69-1.573-1.516-3.061-2.435-4.484C48.793,102.321,0,122.962,0,147.82v63.09c0,0,14.101,81.676,136.009,81.676 c121.908,0,136.009-81.676,136.009-81.676v-63.09C272.018,137.289,263.255,127.515,248.286,119.439z M165.178,187.183 l41.387-56.447c3.819,1.082,7.388,2.25,10.67,3.496l-46.902,52.439C168.633,186.855,166.915,187.025,165.178,187.183z M176.592,185.923l50.794-47.104c8.929,4.863,14.038,10.506,14.038,16.523C241.424,169.119,214.664,180.927,176.592,185.923z"></path> <path d="M103.644,81.275c6.556,5.473,12.772,11.494,16.271,19.465c5.375,12.25,2.166,26.09-4.195,37.32 c2.038,0,5.865-5.162,7.016-6.559c2.168-2.635,4.011-5.537,5.449-8.631c3.002-6.459,4.075-13.668,2.996-20.717 c-1.73-11.311-8.497-20.301-16.574-27.928c-6.466-6.105-13.84-10.881-18.566-18.691c-7.631-12.611-5.1-27.012,2.539-38.986 c-1.724,0-5.035,3.891-6.09,4.982c-2.402,2.49-4.476,5.316-6.077,8.385c-3.289,6.305-4.555,13.537-3.42,20.57 C85.087,63.468,93.925,73.158,103.644,81.275z"></path> <path d="M130.184,41.257c2.675,2.234,5.214,4.691,6.641,7.945c2.193,5,0.884,10.648-1.713,15.23c0.832,0,2.395-2.105,2.863-2.676 c0.885-1.076,1.637-2.26,2.225-3.524c1.225-2.635,1.663-5.578,1.223-8.455c-0.707-4.615-3.468-8.285-6.765-11.396 c-2.638-2.492-5.648-4.441-7.577-7.629c-3.114-5.146-2.081-11.024,1.037-15.91c-0.704,0-2.056,1.588-2.486,2.033 c-0.98,1.016-1.826,2.17-2.48,3.422c-1.342,2.572-1.858,5.523-1.395,8.394C122.61,33.992,126.217,37.947,130.184,41.257z"></path> </g> </g></svg>`,
      items: [
        {
          image: "/images/60798d40d4b36-min-removebg-preview.png",
          title: "Kids Meal",
          description: "Fried chicken, french fries, ketchup and a drink",
          price: "6.99",
        },
      ],
    },

    salads: {
      title: "salads",
      icon: `<svg width="40px" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--emojione-monotone" preserveAspectRatio="xMidYMid meet" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M39.842 28.281c-.582-1.732-1.47-2.352-2.497-2.352c-1.252 0-2.712.919-4.085 1.871c-.817.568-3.98 4.061-5.705 4.061a.936.936 0 0 1-.555-.164c-1.684-1.192.426-6.386.426-8.877c0-2.411-.438-3.332-1.109-3.332c-1.855 0-5.489 7.063-6.502 9.101c-.286.575-.685.802-1.148.802c-1.619 0-4.027-2.785-5.133-3.212a1.447 1.447 0 0 0-.519-.106c-1.848 0-1.808 4.597-1.78 5.817c1.01-.276 1.957-.446 2.785-.446c2.087 0 3.414 1.081 3.068 4.254c-.078.713-.529 2.985.209 3.486a.689.689 0 0 0 .399.111c.851 0 2.199-1.049 2.7-1.369c.674-.432 1.381-.748 1.979-.748c.72 0 1.282.457 1.443 1.722c.096.749-.271 3.599.463 4.054a.677.677 0 0 0 .357.097c1.355 0 3.668-3.386 4.715-3.774a4.386 4.386 0 0 1 1.536-.273c1.393 0 2.718.615 4.073 1.135c.228.088.414.126.565.126c.819 0 .581-1.137-.12-1.864c-1.021-1.064-2.641-.597-3.777-1.359c-1.443-.968.566-2.913 1.346-3.49c.931-.69 2.995-1.799 4.642-1.799c.763 0 1.436.238 1.864.864c.809 1.183-.537 2.677-.197 4.005c.143.551.489.741.899.741c.873 0 2.03-.862 2.11-.944a15.438 15.438 0 0 1 1.713-1.533c-3.04-.673-3.298-4.019-4.165-6.605" fill="#000000"></path><path d="M14.916 25.789s2.629 2.319 3.752 2.319c.215 0 .376-.085.451-.291c1.616-4.425 5.033-9.482 7.264-9.482c.973 0 1.72.963 1.992 3.363c.352 3.107-1.797 7.816-.764 8.889a.23.23 0 0 0 .173.068c1.161 0 5.748-5.874 9.674-5.874a3.6 3.6 0 0 1 .896.111c3.537.907 2.004 6.938 4.875 8.661a3.077 3.077 0 0 0 1.577.449c1.058 0 2.024-.603 2.255-1.85c.583-3.148-9.415-9.25-4.006-9.25c.776 0 1.869.125 3.355.403c.885-6.064.576-7.745-.216-7.745c-.903 0-2.435 2.183-3.55 2.559a.328.328 0 0 1-.1.017c-.637 0-.615-2.294-1.705-2.294c-.704 0-1.871.957-3.977 4.103c-1.086 1.623-1.899 2.265-2.541 2.265c-2.442 0-2.373-9.341-5.303-9.341c-.592 0-1.306.381-2.188 1.296c-1.354 1.406-2.618 1.904-3.801 1.904c-2.881 0-5.268-2.959-7.225-2.959c-.772 0-1.479.461-2.121 1.749c-1.329 2.671 3.171 2.533 1.233 10.93m3.443 1.202c-.526-.236-1.46-.868-2.336-1.588c.162-.793.262-1.505.32-2.161c.247-.414.551-.822.922-1.2c1.511-1.541 3.447-2.028 4.396-1.138c-1.353 1.865-2.544 4.148-3.302 6.087m22.211-3.974c-.494 1.169.467 2.403 1.938 4.016a1.465 1.465 0 0 1-.354.283a1.44 1.44 0 0 1-.45.159c-.468-1.58-1.253-3.097-3.106-3.572a4.552 4.552 0 0 0-.83-.123c-.502-1.632-.269-3.165.682-3.695c1.048-.587 2.576.251 3.619 1.877c-.581.111-1.213.379-1.499 1.055" fill="#000000"></path><path d="M48.007 32.174c-.219 1.431 1.861 1.687.867 4.031c-.51 1.199-4.829 3.963-4.511 4.568c.471.885 1.037 1.229 1.61 1.229c1.134 0 2.289-1.346 2.754-2.512c.609-1.525.766-5.528 2.25-6.27c.251-.127.499-.183.744-.183c1.465 0 2.834 1.981 4.154 2.249c.322-1.434.092-2.922.42-4.364c-5.572-.07 3.096-7.685-1.857-10.792c-.267-.167-.491-.242-.687-.241c-1.559 0-1.196 4.774-5.135 4.774c-.314 0-.657-.031-1.03-.097c-1.441-.254-2.436-.372-3.087-.372c-3.794.002 4.123 3.993 3.508 7.98" fill="#000000"></path><path d="M57.877 24.693a8.384 8.384 0 0 0 .022-2.596c-.358-2.399-2.233-4.351-4.179-4.352c-.665 0-2.257.277-3.01 2.64a36.22 36.22 0 0 0-1.533-.6c.445-2.995.278-5.048-.521-6.097a2.068 2.068 0 0 0-1.673-.844c-1.046 0-2.221.7-3.681 2.197l-.053-.142c-.31-.838-.828-2.24-2.218-2.24c-.95 0-2.208.586-4.852 4.44a57.45 57.45 0 0 0-2.303-.123l-.142-.516c-.825-3.029-1.761-6.461-4.398-6.462h-.001c-1.075 0-2.206.633-3.459 1.934c-.933.97-1.856 1.441-2.823 1.441c-1.179 0-2.386-.676-3.554-1.329c-1.181-.66-2.401-1.343-3.663-1.343c-1.496 0-2.712.917-3.718 2.804c-1.149 2.156-.51 3.58.108 4.958c.27.601.553 1.238.754 2.02C6.283 23.359 2 27.714 2 32.597C2 46.13 15.432 62 32 62c16.569 0 30-15.87 30-29.403c0-2.886-1.518-5.582-4.123-7.904M32 59.961c-12.611 0-23.215-9.896-26.742-20.259c4.959 5.089 15.068 8.576 26.742 8.576s21.781-3.487 26.74-8.575C55.213 50.064 44.61 59.961 32 59.961m11.135-17.486c-.241.758-.99 1.91-1.919 2.721c-1.434 1.251-3.182 1.52-4.015.646c-.7-.738-.585-2.109.219-3.392c1.646-2.628 4.006-3.204 5.03-2.684c-.02.072-.048.141-.062.218c-.142.799.115 1.637.747 2.491m15.368-12.848c-.979 0-1.45 2.712-1.52 4.417c-.062 1.503-.496 2.004-1.117 2.004c-.894 0-2.176-1.036-3.295-1.622c-.358-.188-.633-.271-.849-.271c-.641 0-.758.749-.978 1.809c-.371 1.789-.813 3.645-1.783 5.188c-.712 1.133-1.813 1.921-2.916 1.921c-.725 0-1.451-.34-2.069-1.145c-2.43-3.158 2.908-3.804 3.972-5.969c.616-1.252.419-1.688-.145-1.688c-1.11 0-3.641 1.694-4.163 2.173c-.922.843-1.981 2.085-3.277 2.085c-.219 0-.446-.036-.68-.115c-1.375-.464-1.568-2.194-1.277-3.479c.242-1.074.799-2.039-.637-2.094a3.892 3.892 0 0 0-.152-.003c-.925 0-1.87.304-2.709.684c-1.018.462-2.426 1.288-2.795 2.501c-.115.373 2.354.762 2.738.91c1.924.752 2.865 4.373.852 4.373c-.26 0-.569-.061-.932-.193c-1.262-.471-2.531-1.137-3.852-1.137c-.434 0-.873.072-1.318.247c-.922.362-1.426 1.395-2.152 2.042c-1.074.964-2.024 1.482-2.77 1.482c-1.028 0-1.668-.984-1.709-3.145c-.036-1.756-.373-2.325-.918-2.325c-.972 0-2.604 1.815-4.357 1.949c-.051.003-.1.005-.147.005c-2.339 0-1.429-4.447-1.247-5.818c.199-1.495-.703-2.026-2.092-2.026c-1.561 0-3.732.67-5.644 1.397c.092.082.188.154.276.244c1.75 1.746 2.325 4.049 1.288 5.14c-1.039 1.089-3.298.556-5.046-1.192s-2.325-4.051-1.286-5.141c.887-.937 2.266-.622 3.439.003c1.533-.515 3.088-.964 3.052-1.688c-.273-5.476 1.28-6.498 2.479-6.497a2.76 2.76 0 0 1 1.301.363c1.082-6.969-2.977-7.442-1.07-11.021c.903-1.693 1.846-2.271 2.84-2.271c2.137 0 4.508 2.671 7.217 2.671c1.119 0 2.296-.457 3.537-1.746c1.113-1.156 2.009-1.629 2.746-1.629c3.297.001 3.385 9.47 5.27 9.47c.362 0 .791-.349 1.32-1.181c2.765-4.342 4.236-5.629 5.104-5.629c1.266 0 1.249 2.738 2.086 2.738c.172 0 .382-.117.646-.398c1.389-1.479 2.458-2.156 3.22-2.156c1.797 0 1.886 3.761.422 9.62c0 0 .327.083.806.083c1.021 0 2.728-.375 3.396-2.719c.421-1.476 1.24-2.082 2.114-2.082c1.38 0 2.895 1.51 3.19 3.485c.537 3.607-1.842 6.162-1.656 7.25c.032.193.127.269.269.269c.533 0 1.73-1.085 2.775-1.085c.779 0 1.475.605 1.743 2.719c-.612-1.281-1.122-1.777-1.54-1.777" fill="#000000"></path></g></svg>`,
      items: [
        {
          image: "/images/salad-png-42806.png",
          title: "Nicoise Salad",
          description: "A classic arrangement of tomatoes, tuna, hard-boiled eggs, olives, and green beans.",
          price: "2.99",
        },
        {
          image: "/images/salad-png-42806.png",
          title: "Tuna Salad",
          description: "A hearty salad bound together with mayonnaise, made with cooked or raw ingredients.",
          price: "5.99",
        },
        {
          image: "/images/salad-png-42806.png",
          title: "Fruit Salad",
          description: "A quick and easy chopped salad — a mix of various fruits in their own juices or a light syrup, sometimes served with cream or yogurt.",
          price: "3.99",
        },
      ],
    },
    sauces: {
      title: "sauces",
      icon: `<svg width="40px" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M39.842 28.281c-.582-1.732-1.47-2.352-2.497-2.352c-1.252 0-2.712.919-4.085 1.871c-.817.568-3.98 4.061-5.705 4.061a.936.936 0 0 1-.555-.164c-1.684-1.192.426-6.386.426-8.877c0-2.411-.438-3.332-1.109-3.332c-1.855 0-5.489 7.063-6.502 9.101c-.286.575-.685.802-1.148.802c-1.619 0-4.027-2.785-5.133-3.212a1.447 1.447 0 0 0-.519-.106c-1.848 0-1.808 4.597-1.78 5.817c1.01-.276 1.957-.446 2.785-.446c2.087 0 3.414 1.081 3.068 4.254c-.078.713-.529 2.985.209 3.486a.689.689 0 0 0 .399.111c.851 0 2.199-1.049 2.7-1.369c.674-.432 1.381-.748 1.979-.748c.72 0 1.282.457 1.443 1.722c.096.749-.271 3.599.463 4.054a.677.677 0 0 0 .357.097c1.355 0 3.668-3.386 4.715-3.774a4.386 4.386 0 0 1 1.536-.273c1.393 0 2.718.615 4.073 1.135c.228.088.414.126.565.126c.819 0 .581-1.137-.12-1.864c-1.021-1.064-2.641-.597-3.777-1.359c-1.443-.968.566-2.913 1.346-3.49c.931-.69 2.995-1.799 4.642-1.799c.763 0 1.436.238 1.864.864c.809 1.183-.537 2.677-.197 4.005c.143.551.489.741.899.741c.873 0 2.03-.862 2.11-.944a15.438 15.438 0 0 1 1.713-1.533c-3.04-.673-3.298-4.019-4.165-6.605" fill="#000000"></path></g></svg>`,
      items: [
        {
          image: "/images/pngimg.com - sauce_PNG32.png",
          title: "Ketchup",
          description: "Classic ketchup",
          price: "0.99",
        },
        {
          image: "/images/pngimg.com - sauce_PNG110.png",
          title: "Spicy Mayo",
          description: "Spicy and creamy mayo sauce",
          price: "0.99",
        },
        {
          image: "/images/pngimg.com - sauce_PNG110.png",
          title: "Garlic Aioli",
          description: "Creamy garlic aioli sauce",
          price: "0.99",
        },
      ],
    },
    drinks: {
      title: "drinks",
      icon: `<svg fill="#000000" width="40px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 511.999 511.999"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <path d="M107.927,185.825l24.482,311.724c0.637,8.161,7.44,14.451,15.621,14.451h215.938c8.182,0,14.984-6.29,15.621-14.451 l24.482-311.724H107.927z M256,415.764c-42.692,0-74.752-45.03-74.752-98.199c0-53.142,32.052-98.189,74.752-98.189 c42.713,0,74.752,45.061,74.752,98.189C330.752,370.723,298.696,415.764,256,415.764z"></path> </g> </g> <g> <g> <path d="M409.422,74.44H271.673V46.51l37.083-16.52c7.899-3.521,11.462-12.789,7.931-20.689 c-3.521-7.91-12.779-11.463-20.689-7.941l-46.372,20.647c-5.653,2.518-9.3,8.129-9.3,14.326V74.44H102.578 c-8.662,0-15.673,7.022-15.673,15.673v48.692c0,8.662,7.011,15.673,15.673,15.673h306.844c8.662,0,15.673-7.011,15.673-15.673 V90.113C425.095,81.461,418.084,74.44,409.422,74.44z"></path> </g> </g> </g></svg>`,
      items: [
        {
          image: "/images/wmremove-transformed_1_-removebg-preview.png",
          title: "classic milkshake",
          description: "Vanilla, chocolate, or strawberry milkshake",
          price: "3.99",
        },
        {
          image: "/images/wmremove-transformed_1_-removebg-preview.png",
          title: "soft drinks",
          description: "Coca-Cola, Diet Coke, Sprite, Fanta and refreshing beverages",
          price: "1.99",
        },
        {
          image: "/images/wmremove-transformed_1_-removebg-preview.png",
          title: "fresh lemonade",
          description: "Freshly squeezed lemonade",
          price: "2.99",
        },
      ],
    },
  };

  function renderMenuSection(category) {
    const menuContainer = document.querySelector(".menu");
    const existingBurgerClass = document.querySelectorAll(".burgerclass");
    const existingBurgers = document.querySelectorAll(".burgers1, .burgers2");
    existingBurgerClass.forEach((section) => section.remove());
    existingBurgers.forEach((section) => section.remove());

    const sectionData = menuSections[category];
    if (!sectionData) return;

    const sectionHeader = document.createElement("div");
    sectionHeader.className = "burgerclass";
    sectionHeader.innerHTML = `<h1>${sectionData.title}</h1>${sectionData.icon}`;

    const itemsContainer = document.createElement("div");
    itemsContainer.className = "burgers1";

    sectionData.items.forEach((item) => {
      const itemElement = document.createElement("div");
      itemElement.innerHTML = `
        <img src="${item.image}" alt="${item.title}" />
        <h2>${item.title}</h2>
        <p>${item.description}</p>
        <button class="add-to-cart">add to cart - ${item.price} usd</button>
      `;
      itemsContainer.appendChild(itemElement);
    });

    menuContainer.appendChild(sectionHeader);
    menuContainer.appendChild(itemsContainer);

    const addButtons = document.querySelectorAll(".add-to-cart");
    const cartCount = document.querySelector(".card .addnum");
    addButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        let cardnum = +cartCount.textContent++;
      });
    });
  }

  menuLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      menuLinks.forEach((l) => l.classList.remove("active"));
      this.classList.add("active");
      const category = this.textContent.toLowerCase();
      renderMenuSection(category);
    });
  });

  renderMenuSection("burger");
});
