import { useFormState } from 'react-dom'
import { createLazyFileRoute } from '@tanstack/react-router'
import postContact from '../api/postContact'
import { useMutation } from '@tanstack/react-query'

export const Route = createLazyFileRoute('/contact')({
  component: ContactRoute,
})

function ContactRoute(){
  const mutation = useMutation({
    mutationKey: ['postContact'],
    mutationFn: function (formData) {
      return postContact(
        formData.get("name"),
        formData.get("email"),
        formData.get("message")
      );
    }
  })

  if(mutation.isError){
    return( <h2> Error! </h2>)
  }

  return(
    <div className="contact">
      <h2>Contact</h2>
      {mutation.isSuccess ? ( 
        <h3>Submitted</h3> 
      ) : (
        <form action={mutation.mutate}>
          <InputBox name="name" placeholder='Name' type="text" required />
          <InputBox name="email" placeholder='name@example.com' type='email' required />
          <textarea name="message" placeholder="Message" required></textarea>
          <button type='submit'>Submit</button>
        </form>
      )}
    </div>
  )
}

function InputBox(props){
  const { pending } = useFormState();
  return(
    <input
      disabled={pending}
      type={props.type}
      name={props.name}
      placeholder={props.placeholder}
      />
  )
}