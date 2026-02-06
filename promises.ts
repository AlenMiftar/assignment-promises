const flipCoin = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const result = Math.random();
    if (result > 0.5) {
      resolve("You win!");
    } else {
      reject("You lose!");
    }
  });
};

type AdviceResponse = {
  slip: {
    id: number;
    advice: string;
  };
};

const getAdvice = (): void => {
  fetch("https://api.adviceslip.com/advice")
    .then((response: Response) => response.json())
    .then((data: AdviceResponse) => {
      console.log("Advice:", data.slip.advice);
    })
    .catch((error) => console.error("Error fetching advice:", error));
};

flipCoin()
  .then((message) => {
    console.log(message); // "You win!"
    getAdvice(); // fetching advice
  })
  .catch((error) => {
    console.log(error); // "You lose!"
    console.log("No advice this time...");
  });
