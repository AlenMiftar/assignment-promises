// const flipCoin = (): Promise<string> => {
//   return new Promise((resolve, reject) => {
//     const result = Math.random();
//     if (result > 0.5) {
//       resolve("You win!");
//     } else {
//       reject("You lose!");
//     }
//   });
// };

// type AdviceResponse = {
//   slip: {
//     id: number;
//     advice: string;
//   };
// };

// const getAdvice = (): void => {
//   fetch("https://api.adviceslip.com/advice")
//     .then((response: Response) => response.json())
//     .then((data: AdviceResponse) => {
//       console.log("Advice:", data.slip.advice);
//     })
//     .catch((error) => console.error("Error fetching advice:", error));
// };

// flipCoin()
//   .then((message) => {
//     console.log(message); // "You win!"
//     getAdvice(); // fetching advice
//   })
//   .catch((error) => {
//     console.log(error); // "You lose!"
//     console.log("No advice this time...");
//   });

const flipCoin = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const result: number = Math.random();
    if (result > 0.5) {
      resolve("You win!");
    } else {
      reject("You lose!");
    }
  });
};

const flipCoinResult = async () => {
  try {
    const result = flipCoin();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};

type AdviceResponse = {
  slip: {
    id: number;
    advice: string;
  };
};

const fetchAdvice = async (): Promise<void> => {
  try {
    const response: Response = (await fetch(
      "https://api.adviceslip.com/advice",
    )) as Response;
    const data: AdviceResponse = (await response.json()) as AdviceResponse;
    const advice: string = data.slip.advice;
    console.log("Advice:", advice);
  } catch (error: unknown) {
    console.log("ERROR", error);
  }
};

const getAdViceAfterCoinFlip = async (): Promise<void> => {
  try {
    const result: string = await flipCoin();
    console.log(result);
    const response: Response = (await fetch(
      "https://api.adviceslip.com/advice",
    )) as Response;
    const data: AdviceResponse = (await response.json()) as AdviceResponse;
    const advice: string = data.slip.advice;
    console.log("Advice:", advice);
  } catch (error: unknown) {
    console.log(error, "\nTry again!");
  }
};

getAdViceAfterCoinFlip();
