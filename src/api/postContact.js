async function postContact(name, email, message){
      const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, message })
   })

   if(!response.ok){
    throw new Error("Network response is not okay!")
   }

   return response.json();
}

export default postContact;

