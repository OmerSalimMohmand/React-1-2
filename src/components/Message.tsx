//Impure Component
let count = 0;
const Message = () => {
  //   let count = 0; //It's totally fine to change this object as it is created inside the component rendering phase
  count++; //Undating count as part of rendering the component
  console.log("Message called", count); //The second call will be grayed out as it's comming from the strict mode
  return <div>Message {count}</div>;
};

export default Message;
