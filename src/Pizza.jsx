const Pizza = (props) => {
  const defaultImg = "https://picsum.photos/200"
  return (
    <div className="pizza">
      <h1>{props.name}</h1>
      <p>{props.description}</p>
      <img src={props.image || defaultImg} alt={props.name} />
    </div>
  );
};

export default Pizza;