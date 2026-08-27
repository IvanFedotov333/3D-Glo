const sendForm = ({ formId, someElem = [] }) => {
  const form = document.getElementById(formId);
  const statusBlock = document.createElement("div");
  const loadText = "Загрузка...";
  const errorText = "Ошибка";
  const successText = "Спасибо! Наш менеджер скоро свяжется с вами.";

  const validate = (list) => {
    let success = true;
    list.forEach((input) => {
      const value = input.value.trim();
      const name = input.name;
      if (value === "") {
        success = false;
        input.style.border = "2px solid red";
        return;
      }
      let regex;
      switch (name) {
        case "user_phone":
          regex = /^[0-9+\-()]+$/;
          break;
        case "user_name":
          regex = /^[а-яА-ЯёЁ\s]+$/;
          break;
        case "user_message":
          regex = /^[а-яА-ЯёЁ0-9\s.,!?;:()\-"']+$/;
          break;
        default:
          regex = null;
      }
      if (regex && !regex.test(value)) {
        success = false;
      } else {
        input.style.border = "";
      }
    });
    return success;
  };

  const sendData = (data) => {
    return fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json",
      },
    }).then((res) => res.json());
  };

  const submitForm = () => {
    const formElements = form.querySelectorAll("input, textarea");
    const formData = new FormData(form);
    const formBody = {};

    statusBlock.innerHTML = `
  <div class="sk-chasing-dots">
    <div class="sk-child sk-dot-1"></div>
    <div class="sk-child sk-dot-2"></div>
  </div>`;
    form.append(statusBlock);

    formData.forEach((val, key) => {
      formBody[key] = val;
    });
    someElem.forEach((e) => {
      const element = document.getElementById(e.id);

      if (e.type === "block") {
        formBody[e.id] = element.textContent;
      } else if (e.type === "input") {
        formBody[e.id] = element.value;
      }
    });
    console.log("submit");

    if (validate(formElements)) {
      sendData(formBody)
        .then((data) => {
          statusBlock.textContent = successText;
          formElements.forEach((input) => {
            input.value = "";
          });
        })
        .catch((error) => {
          statusBlock.textContent = errorText;
        });
    } else {
      alert("Данные не валидны!");
    }
  };
  try {
    if (!form) {
      throw new Error("Нет нужной формы");
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      submitForm();
    });
  } catch (error) {
    console.log(error.message);
  }
};

export default sendForm;
