// https://jsonplaceholder.typicode.com/posts
// alert("hi")
const form = document.getElementById("form");
// form.addEventListener("submit",submitForm)
async function submitForm(event) {
  event.preventDefault();
  const title = document.getElementById("title").value;
  const user = document.getElementById("phone").value;
  const body = document.getElementById("message").value;
  const userData = {
    title: title,
    userId: user,
    body: body,
  };
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    const data = await response.json();
    console.log(data);
   form.reset();
    alert("Message Sucessfully Sent")
  } catch (error) {
    console.log(error);
  }
}
