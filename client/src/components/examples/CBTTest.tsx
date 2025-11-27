import CBTTest from "../CBTTest";

export default function CBTTestExample() {
  return <CBTTest onComplete={(answers) => console.log("Test completed:", answers)} />;
}
