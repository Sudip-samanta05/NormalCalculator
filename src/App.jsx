import styles from "./App.module.css";
import Display from "./component/Display";
import ButtonsContainer from "./component/ButtonsContainer";
import { useState } from "react";
function App() {
  const [calval, setcalval] = useState("");
  const onButtonClick = (button) => {
    if (button === "C") {
      setcalval("");
    } else if (button === "=") {
      const result = eval(calval);
      setcalval(result);
    } else {
      const newDisplayVal = calval + button;
      setcalval(newDisplayVal);
    }
  };
  return (
    <div className={styles.calculator}>
      <Display displayVal={calval}></Display>
      <ButtonsContainer onButtonClick={onButtonClick}></ButtonsContainer>
    </div>
  );
}

export default App;
