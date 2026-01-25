/* ================= CONTACT MEDIA ================= */

const media = document.querySelector(".contact-media");

const contactList = [
  {
    id: 1,
    icon: "ph ph-phone-call",
    name: "Phone",
    value: "+91-9028560109",
    href: "tel:+919028560109",
  },
  {
    id: 2,
    icon: "ph ph-envelope",
    name: "Email",
    value: "bhavsarkaran37@gmail.com",
    href: "mailto:bhavsarkaran37@gmail.com",
  },
  {
    id: 3,
    icon: "ph ph-map-pin-area",
    name: "Country",
    value: "India",
    href: "#",
  },
];

if (media) {
  media.innerHTML = contactList
    .map(
      (ele) => `
      <div class="media glass-3d">
        <span><i class="${ele.icon}"></i></span>
        <div class="contact-value">
          <p>${ele.name}</p>
          <a href="${ele.href}">${ele.value}</a>
        </div>
      </div>
    `
    )
    .join("");
}

/* ================= CONTACT FORM ================= */

const form = document.getElementById("contact-form");
const sendBtn = document.getElementById("send-msg");

const originalText = sendBtn.innerHTML;
const originalStyle = {
  backgroundColor: sendBtn.style.backgroundColor,
  color: sendBtn.style.color,
  border: sendBtn.style.border,
  boxShadow: sendBtn.style.boxShadow,
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  sendBtn.innerHTML = "Sending...";
  sendBtn.classList.add("sending");
  sendBtn.disabled = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !phone || !message) {
    resetButton();

    Toastify({
      text: "All Fields are Mandatory!",
      duration: 3000,
      gravity: "top",
      position: "center",
      style: { background: "rgb(206,16,16)" },
    }).showToast();

    return;
  }

  emailjs
    .send("service_levsk0n", "template_hs4thpa", {
      name,
      email,
      phone,
      message,
    })
    .then(
      () => {
        Toastify({
          text: "Message Sent Successfully!",
          duration: 3000,
          gravity: "top",
          position: "center",
          style: { background: "rgb(206,124,16)" },
        }).showToast();

        form.reset();
        setTimeout(resetButton, 1800);
      },
      () => {
        Toastify({
          text: "Message Failed!",
          duration: 3000,
          gravity: "top",
          position: "center",
          style: { background: "rgb(206,16,16)" },
        }).showToast();

        resetButton();
      }
    );
});

function resetButton() {
  sendBtn.innerHTML = originalText;
  sendBtn.classList.remove("sending");
  Object.assign(sendBtn.style, originalStyle);
  sendBtn.disabled = false;
}




// /* ================= CONTACT MEDIA ================= */

// const media = document.querySelector(".contact-media");

// const contactList = [
//   {
//     id: 1,
//     icon: "ph ph-phone-call",
//     name: "Phone",
//     value: "+91-9028560109",
//     href: "tel:+919028560109",
//   },
//   {
//     id: 2,
//     icon: "ph ph-envelope",
//     name: "Email",
//     value: "bhavsarkaran37@gmail.com",
//     href: "mailto:bhavsarkaran37@gmail.com",
//   },
//   {
//     id: 3,
//     icon: "ph ph-map-pin-area",
//     name: "Country",
//     value: "India",
//     href: "#",
//   },
// ];

// const contactContent = contactList
//   .map(
//     (ele) => `
//     <div class="media">
//       <span><i class="${ele.icon}"></i></span>
//       <div class="contact-value">
//         <p>${ele.name}</p>
//         <a href="${ele.href}">${ele.value}</a>
//       </div>
//     </div>
//   `
//   )
//   .join("");

// if (media) media.innerHTML = contactContent;

// /* ================= CONTACT FORM ================= */

// const form = document.getElementById("contact-form");
// const sendBtn = document.getElementById("send-msg");

// const originalText = sendBtn.innerHTML;
// const originalStyle = {
//   backgroundColor: sendBtn.style.backgroundColor,
//   color: sendBtn.style.color,
//   border: sendBtn.style.border,
//   boxShadow: sendBtn.style.boxShadow,
// };

// form.addEventListener("submit", (event) => {
//   event.preventDefault();

//   sendBtn.innerHTML = "Sending...";
//   sendBtn.style.backgroundColor = "gray";
//   sendBtn.style.color = "white";
//   sendBtn.style.border = "none";
//   sendBtn.style.boxShadow = "none";
//   sendBtn.disabled = true;

//   const name = document.getElementById("name").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const phone = document.getElementById("phone").value.trim();
//   const message = document.getElementById("message").value.trim();

//   /* ===== VALIDATION ===== */
//   if (!name || !email || !phone || !message) {
//     sendBtn.innerHTML = originalText;
//     Object.assign(sendBtn.style, originalStyle);
//     sendBtn.disabled = false;

//     Toastify({
//       text: "All Fields are Mandatory!",
//       duration: 3000,
//       close: true,
//       gravity: "top",
//       position: "center",
//       stopOnFocus: true,
//       style: {
//         background: "rgb(206, 16, 16)",
//       },
//     }).showToast();

//     return;
//   }

//   /* ===== EMAIL SEND ===== */
//   emailjs
//     .send("service_levsk0n", "template_hs4thpa", {
//       name,
//       email,
//       phone,
//       message,
//     })
//     .then(
//       () => {
//         Toastify({
//           text: "Message Sent Successfully!",
//           duration: 3000,
//           close: true,
//           gravity: "top",
//           position: "center",
//           stopOnFocus: true,
//           style: {
//             background: "rgb(206, 124, 16)",
//           },
//         }).showToast();

//         form.reset();

//         setTimeout(() => {
//           sendBtn.innerHTML = originalText;
//           Object.assign(sendBtn.style, originalStyle);
//           sendBtn.disabled = false;
//         }, 2000);
//       },
//       (error) => {
//         Toastify({
//           text: "Message Failed!",
//           duration: 3000,
//           close: true,
//           gravity: "top",
//           position: "center",
//           stopOnFocus: true,
//           style: {
//             background: "rgb(206, 16, 16)",
//           },
//         }).showToast();

//         console.error("FAILED...", error);

//         sendBtn.innerHTML = originalText;
//         Object.assign(sendBtn.style, originalStyle);
//         sendBtn.disabled = false;
//       }
//     );
// });