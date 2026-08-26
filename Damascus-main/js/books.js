/* =========================================================
   BOOK FAIR - BOOKS
   معرض الكتاب - الأقسام والكتب
   ========================================================= */


/* =========================================================
   الأقسام الرئيسية
   ========================================================= */

function getActiveLang() {
  return localStorage.getItem("selectedLanguage") || "ar";
}

function t(ar, en) {
  return getActiveLang() === "en" ? (en !== undefined ? en : ar) : ar;
}

let currentCatId = null;

const CATEGORIES = [

  /* =======================================================
     1 - الإدارة
     ======================================================= */

  {
    id: 'management',
    name: 'إدارة',
    name_en: 'Management',
    color: '#4b3827',
    tint: '#f1f5f2',
    edge: '#d8e4dc',

    icon: `
      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="2"
           stroke-linecap="round"
           stroke-linejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    `,

    desc: 'كتب في الإدارة، القيادة، ريادة الأعمال وتنمية الذات',
    desc_en: 'Books in management, leadership, entrepreneurship, and personal growth',

    books: [

      {
        id: 'm1',
        title: 'العادات السبع للناس الأكثر فعالية',
        title_en: 'The 7 Habits of Highly Effective People',
        author: 'ستيفن كوفي',
        author_en: 'Stephen Covey',
        price: 82000,
        image: 'images/books/7-habits.jpg',
        desc: 'كتاب من أشهر كتب تطوير الذات والإدارة، يقدم منهجًا عمليًا لبناء العادات الفعالة وتحقيق النجاح الشخصي والمهني.',
        desc_en: 'A globally renowned classic on personal and professional effectiveness and holistic habits.'
      },

      {
        id: 'm2',
        title: 'الأب الغني والأب الفقير',
        title_en: 'Rich Dad Poor Dad',
        author: 'روبرت كيوساكي',
        author_en: 'Robert Kiyosaki',
        price: 70000,
        image: 'images/books/poor-dad.jpg',
        desc: 'كتاب يتناول الثقافة المالية وطريقة التفكير في المال والاستثمار والعمل.',
        desc_en: 'A foundational financial literacy guide challenging conventional views on money and wealth.'
      },

      {
        id: 'm3',
        title: 'قوة العادات',
        title_en: 'The Power of Habit',
        author: 'تشارلز دويج',
        author_en: 'Charles Duhigg',
        price: 68000,
        image: 'images/books/power-of-habit.jpg',
        desc: 'كتاب يشرح كيفية تشكل العادات وتأثيرها في حياة الإنسان والعمل وكيف يمكن تغييرها.',
        desc_en: 'Explores the science behind habit creation and how conscious alterations transform lives.'
      },

      {
        id: 'm4',
        title: 'ابدأ بلماذا',
        title_en: 'Start with Why',
        author: 'سايمون سينك',
        author_en: 'Simon Sinek',
        price: 75000,
        image: 'images/books/start-with-why.jpg',
        desc: 'كتاب يشرح أهمية معرفة السبب والدافع وراء العمل والقيادة وبناء المؤسسات الناجحة.',
        desc_en: 'Explains how visionary leaders inspire action by clarifying their core purpose.'
      }

    ]
  },


  /* =======================================================
     2 - الأدب
     ======================================================= */

  {
    id: 'literature',
    name: 'أدب',
    name_en: 'Literature',
    color: '#4b3827',
    tint: '#faf6ee',
    edge: '#e8dcc8',

    icon: `
      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="2"
           stroke-linecap="round"
           stroke-linejoin="round">
        <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
        <line x1="16" y1="8" x2="2" y2="22"/>
        <line x1="17.5" y1="15" x2="9" y2="15"/>
      </svg>
    `,

    desc: 'روايات، قصص، كتابات أدبية ونصوص كلاسيكية وحديثة',
    desc_en: 'Novels, short stories, literary masterpieces, and classic Arabic prose',

    books: [

      {
        id: 'l1',
        title: 'مجدولين',
        title_en: 'Magdalene',
        author: 'مصطفى لطفي المنفلوطي',
        author_en: 'Mustafa Lutfi Al-Manfaluti',
        price: 60000,
        image: 'images/books/bodyy-.jpg',
        desc: 'رواية أدبية كلاسيكية مؤثرة تتناول الحب والوفاء وتفاصيل المشاعر الإنسانية.',
        desc_en: 'A timeless Arabic literary novel portraying love, fidelity, and profound human emotions.'
      },

      {
        id: 'l2',
        title: 'موسم الهجرة إلى الشمال',
        title_en: 'Season of Migration to the North',
        author: 'الطيب صالح',
        author_en: 'Tayeb Salih',
        price: 55000,
        image: 'images/books/migration.jpg',
        desc: 'من أشهر الروايات العربية، وتتناول العلاقة المعقدة بين الشرق والغرب.',
        desc_en: 'One of the most celebrated Arabic novels examining East-West cultural encounters.'
      },

      {
        id: 'l3',
        title: 'ساق البامبو',
        title_en: 'The Bamboo Stalk',
        author: 'سعود السنعوسي',
        author_en: 'Saud Alsanousi',
        price: 58000,
        image: 'images/books/stalk.jpg',
        desc: 'رواية تتناول الهوية والانتماء والبحث عن الذات.',
        desc_en: 'An award-winning novel exploring identity, heritage, and the quest for self-belonging.'
      },

      {
        id: 'l4',
        title: 'الأيام',
        title_en: 'The Days (Al-Ayyam)',
        author: 'طه حسين',
        author_en: 'Taha Hussein',
        price: 40000,
        image: 'images/books/al-ayyam.jpg',
        desc: 'السيرة الذاتية للأديب طه حسين، وتحكي رحلته مع العلم والمعرفة.',
        desc_en: 'The renowned autobiography of Taha Hussein recounting his journey of perseverance and intellect.'
      }
     ]
  },

  /* =======================================================
     3 - الشعر
     ======================================================= */

  {
    id: 'poetry',
    name: 'شعر',
    name_en: 'Poetry',
    color: '#4b3827',
    tint: '#eef2f8',
    edge: '#d5deeb',

    icon: `
      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="2"
           stroke-linecap="round"
           stroke-linejoin="round">
        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>
      </svg>
    `,

    desc: 'ديوان الشعر العربي، الحديث والنصوص الشعرية الخالدة',
    desc_en: 'Anthologies of classical and contemporary Arabic poetic heritage',

    books: [

      {
        id: 'p1',
        title: 'ديوان المتنبي',
        title_en: 'Diwan Al-Mutanabbi',
        author: 'المتنبي',
        author_en: 'Al-Mutanabbi',
        price: 50000,
        image: 'images/books/mutanabbi.jpg',
        desc: 'مجموعة من أشهر قصائد المتنبي، أحد أبرز شعراء العربية.',
        desc_en: 'The collected works of Al-Mutanabbi, one of the greatest poets in Arabic literature.'
      },

      {
        id: 'p2',
        title: 'الأعمال الشعرية',
        title_en: 'Poetical Works',
        author: 'محمود درويش',
        author_en: 'Mahmoud Darwish',
        price: 48000,
        image: 'images/books/mahmoud.jpg',
        desc: 'مختارات من الأعمال الشعرية للشاعر الفلسطيني محمود درويش.',
        desc_en: 'Selected poetry by the iconic Palestinian voice of modern Arabic lyricism.'
      },

      {
        id: 'p3',
        title: 'الشوقيات',
        title_en: 'Al-Shawqiyyat',
        author: 'أحمد شوقي',
        author_en: 'Ahmed Shawqi',
        price: 42000,
        image: 'images/books/shawqiyat.jpg',
        desc: 'مجموعة شعرية من أعمال أمير الشعراء أحمد شوقي.',
        desc_en: 'The poetic collection by the revered Prince of Poets, Ahmed Shawqi.'
      },

      {
        id: 'p4',
        title: 'أشعار نزار قباني',
        title_en: 'Poems of Nizar Qabbani',
        author: 'نزار قباني',
        author_en: 'Nizar Qabbani',
        price: 45000,
        image: 'images/books/nizar.jpg',
        desc: 'مجموعة مختارة من القصائد الشعرية لنزار قباني.',
        desc_en: 'A celebrated anthology of romance and Damascus nostalgia by Nizar Qabbani.'
      }

    ]
  },


  /* =======================================================
     4 - علم النفس
     ======================================================= */

  {
    id: 'kids',
    name: 'علم النفس',
    name_en: 'Psychology',
    color: '#4b3827',
    tint: '#f6f1f6',
    edge: '#e4d8e5',

    icon: `
      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="2"
           stroke-linecap="round"
           stroke-linejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    `,

    desc: 'كتب نفسية وعلاقات وتطوير الشخصية والوعي الذاتي',
    desc_en: 'Psychology, relationships, cognitive well-being, and personal awareness',

    books: [

      {
        id: 'k1',
        title: 'جلسات نفسية',
        title_en: 'Psychological Sessions',
        author: 'محمد ابراهيم',
        author_en: 'Mohamed Ibrahim',
        price: 35000,
        image: 'images/books/little-prince.jpg',
        desc: 'كتاب يقدم نصائح وأفكاراً نفسية عملية لمواجهة الضغوط واستعادة التوازن الداخلي.',
        desc_en: 'Practical psychological insights into overcoming anxiety and maintaining mental balance.'
      },

      {
        id: 'k2',
        title: 'أحببت وغداً',
        title_en: 'I Loved a Villain',
        author: 'عماد رشاد عثمان',
        author_en: 'Emad Rashad Osman',
        price: 32000,
        image: 'images/books/alice.jpg',
        desc: 'كتاب يتناول التعافي من العلاقات المؤذية وفهم أنماط التعلق العاطفي.',
        desc_en: 'A guide to healing from toxic relationship cycles and understanding emotional attachments.'
      },

      {
        id: 'k3',
        title: 'ممتلئ بالفراغ',
        title_en: 'Filled with Emptiness',
        author: 'عماد رشاد عثمان',
        author_en: 'Emad Rashad Osman',
        price: 30000,
        image: 'images/books/world-stories.jpg',
        desc: 'قراءة نفسية معمقة حول الشعور بالفراغ والتعامل مع الألم النفسي وتجاوزه.',
        desc_en: 'A profound psychological examination of existential emptiness and inner recovery.'
      },

      {
        id: 'k4',
        title: 'مذكرات طبيب نفسي',
        title_en: 'Memoirs of a Psychiatrist',
        author: 'ارفين د. يالوم',
        author_en: 'Irvin D. Yalom',
        price: 28000,
        image: 'images/books/stories.jpg',
        desc: 'قصص وتأملات سريرية ملهمة من مسيرة الطبيب النفسي إرفين يالوم.',
        desc_en: 'Inspiring clinical stories and wisdom gathered from decades of psychotherapy.'
      }

    ]
  }

];



/* =========================================================
   الأيقونات
   ========================================================= */

const ICONS = {

  cart: `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round">
      <circle cx="9" cy="21" r="1"/>
      <circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  `,

  trash: `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
      <path d="M10 11v6"/>
      <path d="M14 11v6"/>
      <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>
    </svg>
  `

};



/* =========================================================
   السلة
   ========================================================= */

let cart = [
  {
    id: 'm1',
    qty: 1
  },
  {
    id: 'l1',
    qty: 1
  },
  {
    id: 'p1',
    qty: 1
  }
];



/* =========================================================
   أدوات مساعدة
   ========================================================= */

const $ = id => document.getElementById(id);


/* تنسيق السعر */

const fmt = number => {
  return Number(number).toLocaleString('en-US');
};


/* البحث عن كتاب */

const findBook = id => {

  for (const category of CATEGORIES) {

    const book = category.books.find(
      book => book.id === id
    );

    if (book) {
      return book;
    }

  }

  return null;
};


/* معرفة القسم الذي ينتمي إليه الكتاب */

const catOf = book => {

  return CATEGORIES.find(category =>
    category.books.some(item => item.id === book.id)
  );

};



/* =========================================================
   عرض صورة الغلاف الحقيقية
   ========================================================= */

function coverHTML(book, size = '') {
  const bookTitle = t(book.title, book.title_en);
  return `
    <div class="cover ${size}">

      <img
        src="${book.image}"
        alt="${t('غلاف كتاب', 'Cover of')} ${bookTitle}"
        loading="lazy"
        onerror="this.onerror=null; this.src='images/books/default-book.jpg';"
      >

    </div>
  `;

}



/* =========================================================
   الرسائل الصغيرة Toast
   ========================================================= */

let toastTimer;

function toast(message) {

  const toastElement = $('toast');

  if (!toastElement) return;

  toastElement.textContent = message;

  toastElement.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toastElement.classList.remove('show');

  }, 2200);

}



/* =========================================================
   عرض الأقسام الرئيسية
   ========================================================= */

function renderCategories() {

  const container = $('categoriesGrid');

  if (!container) return;

  const currencyStr = t('ل.س', 'SYP');
  const addCartStr = t('أضف للسلة', 'Add to Cart');
  const showMoreStr = t('عرض المزيد', 'Show More');

  container.innerHTML = CATEGORIES.map(category => {

    const firstBook = category.books[0];
    const catName = t(category.name, category.name_en);
    const catDesc = t(category.desc, category.desc_en);
    const bookTitle = t(firstBook.title, firstBook.title_en);
    const bookAuthor = t(firstBook.author, firstBook.author_en);

    return `

      <article
        class="cat-card"
        style="
          --cat:${category.color};
          --tint:${category.tint};
          --edge:${category.edge};
        "
      >

        <div class="cat-head">

          <span class="cat-icon">
            ${category.icon}
          </span>

          <h3>
            ${catName}
          </h3>

        </div>


        <p class="cat-desc">
          ${catDesc}
        </p>


        <div class="featured">

          <div class="featured-info">

            <h4>
              ${bookTitle}
            </h4>

            <p class="author">
              ${bookAuthor}
            </p>

            <div class="feat-row">

              <button
                class="add-btn"
                data-add="${firstBook.id}"
                title="${addCartStr}"
                aria-label="${addCartStr}"
              >
                ${ICONS.cart}
              </button>

              <span class="price">
                ${fmt(firstBook.price)} ${currencyStr}
              </span>

            </div>

          </div>


          ${coverHTML(firstBook)}

        </div>


        <button
          class="more-btn"
          data-cat="${category.id}"
        >
          ${showMoreStr}
        </button>

      </article>

    `;

  }).join('');

}



/* =========================================================
   فتح قسم معين
   ========================================================= */

function openCategory(id) {

  currentCatId = id;

  const category = CATEGORIES.find(
    category => category.id === id
  );

  if (!category) return;

  const catName = t(category.name, category.name_en);
  const catDesc = t(category.desc, category.desc_en);
  const currencyStr = t('ل.س', 'SYP');
  const addCartStr = t('أضف للسلة', 'Add to Cart');
  const detailsStr = t('عرض تفاصيل الكتاب', 'View Book Details');

  $('catTitle').textContent = catName;
  $('catTitle').style.color = category.color;
  $('catDesc').textContent = catDesc;

  $('booksGrid').innerHTML =
    category.books.map(book => {
      const bookTitle = t(book.title, book.title_en);
      const bookAuthor = t(book.author, book.author_en);

      return `

      <article
        class="book-card"
        style="
          --cat:${category.color};
          --edge:${category.edge};
        "
      >

        <button
          class="book-cover-btn"
          data-open="${book.id}"
          title="${detailsStr}"
          aria-label="${detailsStr}"
        >

          ${coverHTML(book)}

        </button>


        <h4>
          ${bookTitle}
        </h4>


        <p class="author">
          ${bookAuthor}
        </p>


        <div class="book-foot">

          <span class="price">
            ${fmt(book.price)} ${currencyStr}
          </span>


          <button
            class="add-btn wide"
            data-add="${book.id}"
          >
            ${ICONS.cart}
            ${addCartStr}
          </button>

        </div>

      </article>

    `;
    }).join('');


  $('homeView').hidden = true;

  $('categoryView').hidden = false;


  $('categoryView').scrollIntoView({
    behavior: 'smooth'
  });

}



/* =========================================================
   نافذة تفاصيل الكتاب
   ========================================================= */

function openBook(id) {

  const book = findBook(id);

  if (!book) return;


  const category = catOf(book);

  if (!category) return;

  const catName = t(category.name, category.name_en);
  const bookTitle = t(book.title, book.title_en);
  const bookAuthor = t(book.author, book.author_en);
  const bookDesc = t(book.desc, book.desc_en);
  const currencyStr = t('ل.س', 'SYP');
  const authorPrefix = t('تأليف: ', 'Author: ');
  const addCartStr = t('إضافة إلى السلة', 'Add to Cart');

  $('modalBody').innerHTML = `

    ${coverHTML(book, 'large')}


    <div class="modal-info">

      <span
        class="chip"
        style="
          color:${category.color};
          border-color:${category.color};
        "
      >
        ${catName}
      </span>


      <h3>
        ${bookTitle}
      </h3>


      <p class="author">
        ${authorPrefix}${bookAuthor}
      </p>


      <p class="desc">
        ${bookDesc || ''}
      </p>


      <div class="modal-foot">

        <span
          class="price big"
          style="color:${category.color}"
        >
          ${fmt(book.price)} ${currencyStr}
        </span>


        <button
          class="add-btn wide"
          data-add="${book.id}"
          style="
            --cat:${category.color};
            --edge:${category.color};
          "
        >
          ${ICONS.cart}
          ${addCartStr}
        </button>

      </div>

    </div>

  `;


  $('bookModal').hidden = false;

}



/* =========================================================
   إضافة كتاب إلى السلة
   ========================================================= */

function addToCart(id) {

  const book = findBook(id);

  if (!book) return;


  const item = cart.find(
    item => item.id === id
  );


  if (item) {

    item.qty++;

  } else {

    cart.push({
      id: id,
      qty: 1
    });

  }


  renderCart();

  const bookTitle = t(book.title, book.title_en);
  toast(
    t(`🛒 تمت إضافة "${bookTitle}" إلى السلة`, `🛒 Added "${bookTitle}" to cart`)
  );

}



/* =========================================================
   تغيير كمية الكتاب
   ========================================================= */

function changeQty(id, difference) {

  const item = cart.find(
    item => item.id === id
  );

  if (!item) return;


  item.qty += difference;


  if (item.qty < 1) {
    item.qty = 1;
  }


  renderCart();

}



/* =========================================================
   حذف كتاب من السلة
   ========================================================= */

function removeItem(id) {

  cart = cart.filter(
    item => item.id !== id
  );


  renderCart();


  toast(t('🗑️ تمت إزالة الكتاب من السلة', '🗑️ Book removed from cart'));

}



/* =========================================================
   عرض السلة
   ========================================================= */

function renderCart() {

  const body = $('cartBody');

  if (!body) return;

  const currencyStr = t('ل.س', 'SYP');
  const decStr = t('تقليل الكمية', 'Decrease Quantity');
  const incStr = t('زيادة الكمية', 'Increase Quantity');
  const removeStr = t('إزالة', 'Remove');

  if (cart.length === 0) {

    body.innerHTML = `

      <tr>

        <td
          colspan="5"
          class="empty-msg"
        >
          ${t('🛒 سلتك فارغة حالياً — تصفح الأقسام وأضف كتبك المفضلة', '🛒 Your cart is currently empty — explore categories and add your favorite books')}
        </td>

      </tr>

    `;

  } else {

    body.innerHTML = cart.map(item => {

      const book = findBook(item.id);

      if (!book) return '';

      const category = catOf(book);
      const catName = t(category.name, category.name_en);
      const bookTitle = t(book.title, book.title_en);

      return `

        <tr>

          <td>

            <div class="cell-book">

              ${coverHTML(book, 'thumb')}

              <span>
                ${bookTitle}
              </span>

            </div>

          </td>


          <td>

            <span
              class="cat-label"
              style="color:${category.color}"
            >
              ${catName}
            </span>

          </td>


          <td>
            ${fmt(book.price)} ${currencyStr}
          </td>


          <td>

            <div class="qty">

              <button
                data-dec="${book.id}"
                aria-label="${decStr}"
              >
                −
              </button>


              <span>
                ${item.qty}
              </span>


              <button
                data-inc="${book.id}"
                aria-label="${incStr}"
              >
                +
              </button>

            </div>


            <span class="line-total">
              ${fmt(book.price * item.qty)} ${currencyStr}
            </span>

          </td>


          <td>

            <button
              class="remove-btn"
              data-remove="${book.id}"
              title="${removeStr}"
              aria-label="${removeStr}"
            >
              ${ICONS.trash}
            </button>

          </td>

        </tr>

      `;

    }).join('');

  }


  updateSummary();

}



/* =========================================================
   تحديث ملخص الطلب
   ========================================================= */

function updateSummary() {

  let count = 0;

  let total = 0;


  cart.forEach(item => {

    const book = findBook(item.id);

    if (!book) return;


    count += item.qty;

    total += book.price * item.qty;

  });


  const discount = 0;

  const grandTotal =
    total - discount;

  const currencyStr = t('ل.س', 'SYP');

  if ($('sumCount')) $('sumCount').textContent = count;
  if ($('sumTotal')) $('sumTotal').textContent = fmt(total) + ' ' + currencyStr;
  if ($('sumDiscount')) $('sumDiscount').textContent = fmt(discount) + ' ' + currencyStr;
  if ($('sumGrand')) $('sumGrand').textContent = fmt(grandTotal) + ' ' + currencyStr;

}



/* =========================================================
   الأحداث
   ========================================================= */

document.addEventListener('click', event => {


  /* إضافة للسلة */

  const addButton =
    event.target.closest('[data-add]');

  if (addButton) {

    addToCart(
      addButton.dataset.add
    );

    return;

  }



  /* زيادة الكمية */

  const increaseButton =
    event.target.closest('[data-inc]');

  if (increaseButton) {

    changeQty(
      increaseButton.dataset.inc,
      1
    );

    return;

  }



  /* إنقاص الكمية */

  const decreaseButton =
    event.target.closest('[data-dec]');

  if (decreaseButton) {

    changeQty(
      decreaseButton.dataset.dec,
      -1
    );

    return;

  }



  /* حذف من السلة */

  const removeButton =
    event.target.closest('[data-remove]');

  if (removeButton) {

    removeItem(
      removeButton.dataset.remove
    );

    return;

  }



  /* فتح القسم */

  const categoryButton =
    event.target.closest('[data-cat]');

  if (categoryButton) {

    openCategory(
      categoryButton.dataset.cat
    );

    return;

  }



  /* فتح تفاصيل الكتاب */

  const bookButton =
    event.target.closest('[data-open]');

  if (bookButton) {

    openBook(
      bookButton.dataset.open
    );

    return;

  }

});



/* =========================================================
   زر الرجوع إلى الأقسام
   ========================================================= */

if ($('backBtn')) {
  $('backBtn').addEventListener('click', () => {
    currentCatId = null;
    $('categoryView').hidden = true;
    $('homeView').hidden = false;
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}



/* =========================================================
   تفريغ السلة
   ========================================================= */

if ($('emptyBtn')) {
  $('emptyBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      toast(t('🛒 السلة فارغة بالفعل', '🛒 Cart is already empty'));
      return;
    }
    cart = [];
    renderCart();
    toast(t('🗑️ تم تفريغ السلة', '🗑️ Cart emptied'));
  });
}



/* =========================================================
   إتمام الطلب
   ========================================================= */

if ($('checkoutBtn')) {
  $('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      toast(t('📚 سلتك فارغة! أضف بعض الكتب أولاً', '📚 Your cart is empty! Add some books first'));
      return;
    }

    let total = 0;
    cart.forEach(item => {
      const book = findBook(item.id);
      if (book) {
        total += book.price * item.qty;
      }
    });

    toast(
      t(`🎉 تم إرسال طلبك بنجاح! المجموع: ${fmt(total)} ل.س`, `🎉 Order submitted successfully! Total: ${fmt(total)} SYP`)
    );

    cart = [];
    renderCart();
  });
}



/* =========================================================
   إغلاق نافذة تفاصيل الكتاب
   ========================================================= */

if ($('modalClose')) {
  $('modalClose').addEventListener('click', () => {
    $('bookModal').hidden = true;
  });
}

if ($('bookModal')) {
  $('bookModal').addEventListener('click', event => {
    if (event.target === $('bookModal')) {
      $('bookModal').hidden = true;
    }
  });
}



/* =========================================================
   الاستماع لتغيير اللغة
   ========================================================= */

window.addEventListener('siteLanguageChanged', () => {
  renderCategories();
  if (currentCatId && $('categoryView') && !$('categoryView').hidden) {
    const category = CATEGORIES.find(c => c.id === currentCatId);
    if (category) {
      $('catTitle').textContent = t(category.name, category.name_en);
      $('catDesc').textContent = t(category.desc, category.desc_en);
      openCategory(currentCatId);
    }
  }
  renderCart();
});



/* =========================================================
   تشغيل الموقع
   ========================================================= */

renderCategories();

renderCart();
/* =====================================================
   الكتب الأكثر طلبًا
   FAVORITES + SHOPPING CART
===================================================== */

(function () {

    /* ==========================================
       المفضلة
    ========================================== */

    document.addEventListener("click", function (event) {

        const favoriteButton =
            event.target.closest(".requested-favorite");

        if (!favoriteButton) return;


        const icon =
            favoriteButton.querySelector("i");

        if (!icon) return;


        favoriteButton.classList.toggle("active");


        if (favoriteButton.classList.contains("active")) {

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

        } else {

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

        }

    });



    /* ==========================================
       سلة المشتريات
    ========================================== */

    let requestedCart = [];


    /* ==========================================
       إضافة كتاب للسلة
    ========================================== */

    document.addEventListener("click", function (event) {

        const cartButton =
            event.target.closest(
                ".requested-cart-button"
            );


        if (!cartButton) return;


        event.preventDefault();


        const bookName =
            cartButton.getAttribute(
                "data-book"
            );


        const bookPrice =
            cartButton.getAttribute(
                "data-price"
            );


        if (!bookName || !bookPrice) {

            console.error(
                "بيانات الكتاب غير موجودة."
            );

            return;

        }


        /* إضافة الكتاب */

        requestedCart.push({

            title: bookName,

            price: bookPrice

        });


        /* تحديث الرقم */

        updateRequestedCart();
/* إضافة الكتاب */
requestedCart.push({
    title: bookName,
    price: bookPrice
});

/* تحديث الرقم */
updateRequestedCart();

// ✅ أضف الإشعار هنا - بعد السطر 1341 مباشرة
addNotification("📚 كتاب جديد", `تمت إضافة "${bookName}" إلى السلة`);

/* تغيير الزر */

        /* تغيير الزر */

        const originalContent =
            cartButton.innerHTML;


        cartButton.classList.add("added");


        cartButton.innerHTML = `

            <i class="fa-solid fa-check"></i>

            <span>تمت الإضافة</span>

        `;


        setTimeout(function () {

            cartButton.classList.remove(
                "added"
            );

            cartButton.innerHTML =
                originalContent;

        }, 1000);

    });



    /* ==========================================
       تحديث السلة
    ========================================== */

    function updateRequestedCart() {

        const number =
            document.getElementById(
                "requestedCartNumber"
            );


        if (number) {

            number.textContent =
                requestedCart.length;

        }


        renderRequestedCart();

    }



    /* ==========================================
       عرض محتويات السلة
    ========================================== */

    function renderRequestedCart() {

        const items =
            document.getElementById(
                "requestedCartItems"
            );


        const empty =
            document.getElementById(
                "requestedCartEmpty"
            );


        const totalElement =
            document.getElementById(
                "requestedCartTotal"
            );


        if (!items) return;


        items.innerHTML = "";


        if (requestedCart.length === 0) {

            if (empty) {

                empty.style.display =
                    "flex";

            }


            if (totalElement) {

                totalElement.textContent =
                    "0 ل.س";

            }

            return;

        }


        if (empty) {

            empty.style.display =
                "none";

        }


        let total = 0;


        requestedCart.forEach(
            function (book, index) {

                const item =
                    document.createElement("div");


                item.className =
                    "requested-cart-item";


                item.innerHTML = `

                    <div class="requested-cart-item-info">

                        <h4>
                            ${book.title}
                        </h4>

                        <p>
                            ${book.price}
                        </p>

                    </div>

                    <button
                        type="button"
                        class="requested-cart-remove"
                        data-index="${index}">

                        <i class="fa-solid fa-trash"></i>

                    </button>

                `;


                items.appendChild(item);


                const price =
                    parseInt(
                        book.price.replace(
                            /[^\d]/g,
                            ""
                        ),
                        10
                    );


                if (!isNaN(price)) {

                    total += price;

                }

            }
        );


        if (totalElement) {

            totalElement.textContent =
                total.toLocaleString(
                    "en-US"
                ) + " ل.س";

        }

    }



    /* ==========================================
       حذف كتاب
    ========================================== */

    document.addEventListener("click", function (event) {

        const removeButton =
            event.target.closest(
                ".requested-cart-remove"
            );


        if (!removeButton) return;


        const index =
            Number(
                removeButton.getAttribute(
                    "data-index"
                )
            );


        if (
            Number.isNaN(index)
        ) {

            return;

        }


        requestedCart.splice(
            index,
            1
        );


        updateRequestedCart();

    });



    /* ==========================================
       فتح السلة
    ========================================== */

    document.addEventListener("click", function (event) {

        const cart =
            event.target.closest(
                "#requestedShoppingCart"
            );


        if (!cart) return;


        const overlay =
            document.getElementById(
                "requestedCartOverlay"
            );


        if (overlay) {

            overlay.classList.add(
                "open"
            );

        }

    });



    /* ==========================================
       إغلاق السلة
    ========================================== */

    document.addEventListener("click", function (event) {

        const closeButton =
            event.target.closest(
                "#requestedCartClose"
            );


        if (closeButton) {

            const overlay =
                document.getElementById(
                    "requestedCartOverlay"
                );


            if (overlay) {

                overlay.classList.remove(
                    "open"
                );

            }

            return;

        }


        /* الضغط على الخلفية */

        if (
            event.target.classList.contains(
                "requested-cart-overlay"
            )
        ) {

            event.target.classList.remove(
                "open"
            );

        }

    });



    /* ==========================================
       البداية
    ========================================== */

    console.log(
        "Most Requested Books: JavaScript يعمل بنجاح"
    );

})();
/* =====================================================
   كتب الخصومات والعروض فقط
   لا يتدخل في نظام الكتب الأساسي
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       السلة - كتب العروض فقط
    ========================================= */

    const offerCartButtons =
        document.querySelectorAll(".offers-section .cart-btn");

    offerCartButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const book = {
                title: this.dataset.title,
                author: this.dataset.author,
                price: Number(this.dataset.price),
                image: this.dataset.image
            };

            /*
             * نستخدم اسمًا مختلفًا حتى لا يحدث
             * أي تعارض مع نظام السلة الأساسي
             */

            let offerCart =
                JSON.parse(
                    localStorage.getItem("offerCart")
                ) || [];


            offerCart.push(book);


            localStorage.setItem(
                "offerCart",
                JSON.stringify(offerCart)
            );


            /* تغيير الأيقونة فقط */

            this.innerHTML = `
                <i class="fa-solid fa-check"></i>
            `;


            setTimeout(() => {

                this.innerHTML = `
                    <i class="fa-solid fa-cart-shopping"></i>
                `;

            }, 1200);

        });

    });



    /* =========================================
       المفضلة - كتب العروض فقط
    ========================================= */

    const offerFavoriteButtons =
        document.querySelectorAll(
            ".offers-section .favorite-btn"
        );


    offerFavoriteButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const title = this.dataset.title;


            let offerFavorites =
                JSON.parse(
                    localStorage.getItem("offerFavorites")
                ) || [];


            const index =
                offerFavorites.indexOf(title);


            /* إزالة من المفضلة */

            if (index !== -1) {

                offerFavorites.splice(index, 1);

                this.classList.remove("active");

                this.innerHTML = `
                    <i class="fa-regular fa-heart"></i>
                `;

            }


            /* إضافة للمفضلة */

            else {

                offerFavorites.push(title);

                this.classList.add("active");

                this.innerHTML = `
                    <i class="fa-solid fa-heart"></i>
                `;

            }


            localStorage.setItem(
                "offerFavorites",
                JSON.stringify(offerFavorites)
            );

        });

    });



    /* =========================================
       المشاركة - كتب العروض فقط
    ========================================= */

    const offerShareButtons =
        document.querySelectorAll(
            ".offers-section .share-btn"
        );


    offerShareButtons.forEach(function (button) {

        button.addEventListener("click", async function () {

            const title = this.dataset.title;


            try {

                if (navigator.share) {

                    await navigator.share({

                        title: title,

                        text:
                            `اكتشف كتاب ${title} ضمن عروض معرض الكتاب الدمشقي`,

                        url: window.location.href

                    });

                }

                else {

                    await navigator.clipboard.writeText(
                        window.location.href
                    );

                    alert("تم نسخ رابط الكتاب");

                }

            }

            catch (error) {

                console.log(
                    "تم إلغاء عملية المشاركة"
                );

            }

        });

    });

});