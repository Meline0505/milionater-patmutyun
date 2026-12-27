import { useMemo, useState } from "react";

const questions = [
  {
    id: 1,
    level: "easy",
    question: "Ո՞ր հայ արքայի անունն է կապվում Տիգրանակերտ մայրաքաղաքի հիմնադրման հետ։",
    answers: ["Արտաշես Ա", "Տրդատ Գ", "Տիգրան Մեծ", "Արտավազդ Բ"],
    correct: 2
  },
  {
    id: 2,
    level: "easy",
    question: "Հայկական ո՞ր պատմական մայրաքաղաքն է հայտնի որպես հազար ու մեկ եկեղեցիների քաղաք։",
    answers: ["Անի", "Դվին", "Վան", "Արտաշատ"],
    correct: 0
  },
  {
    id: 3,
    level: "easy",
    question: "Ո՞ր ճակատամարտում է հայոց զորքը Վարդան Մամիկոնյանի գլխավորությամբ պայքարել Սասանյան Պարսկաստանի դեմ։",
    answers: ["Բաշ Ապարանի", "Սարդարապատի", "Ձիրավի", "Ավարայրի"],
    correct: 3
  },
  {
    id: 4,
    level: "easy",
    question: "Հայաստանի Հանրապետության զինանշանի կենտրոնական հատվածում ի՞նչ է պատկերված։",
    answers: ["Արարատ լեռը՝ Նոյյան տապանով", "Էջմիածնի Մայր տաճարը", "Գառնու տաճարը", "Խաչքար"],
    correct: 0
  },
  {
    id: 5,
    level: "easy",
    question: "Ո՞ր հայ գրողն է հեղինակել «Սասունցի Դավիթ» պոեմը։",
    answers: ["Եղիշե Չարենց", "Հովհաննես Թումանյան", "Ավետիք Իսահակյան", "Պարույր Սևակ"],
    correct: 1
  },
  {
    id: 6,
    level: "easy",
    question: "Ո՞ր թվականին է Հայաստանը հռչակել անկախությունը։",
    answers: ["1988 թ.", "1990 թ.", "1991 թ.", "1992 թ."],
    correct: 2
  },
  {
    id: 7,
    level: "easy",
    question: "Ո՞ր հայ թագավորի օրոք քրիստոնեությունը հռչակվեց պետական կրոն Հայաստանում։",
    answers: ["Արտաշես Ա", "Տիգրան Մեծ", "Տրդատ Գ", "Արշակ Բ"],
    correct: 2
  },
  {
    id: 8,
    level: "easy",
    question: "Ո՞ր հայկական երաժշտական գործիքն է պատրաստվում հիմնականում ծիրանենու փայտից։",
    answers: ["Դհոլ", "Քանոն", "Շվի", "Դուդուկ"],
    correct: 3
  },
  {
    id: 9,
    level: "easy",
    question: "Ո՞ր հայ պատմիչն է հայտնի Պատմահայր պատվանունով։",
    answers: ["Եղիշե", "Մովսես Խորենացի", "Ղազար Փարպեցի", "Ագաթանգեղոս"],
    correct: 1
  },
  {
    id: 10,
    level: "easy",
    question: "Ո՞ր հայկական հեթանոսական աստվածն էր համարվում ռազմի և քաջության աստվածը։",
    answers: ["Վահագն", "Արամազդ", "Անահիտ", "Աստղիկ"],
    correct: 0
  },
  {
    id: 11,
    level: "medium",
    question: "Ո՞ր թվականին է տեղի ունեցել Ավարայրի ճակատամարտը։",
    answers: ["405 թ.", "451 թ.", "484 թ.", "387 թ."],
    correct: 1
  },
  {
    id: 12,
    level: "medium",
    question: "Ո՞վ է ստեղծել հայոց այբուբենը։",
    answers: ["Մովսես Խորենացի", "Սահակ Պարթև", "Մեսրոպ Մաշտոց", "Գրիգոր Լուսավորիչ"],
    correct: 2
  },
  {
    id: 13,
    level: "medium",
    question: "Ո՞ր արքայի օրոք է կառուցվել Գառնիի հեթանոսական տաճարը։",
    answers: ["Տրդատ Ա", "Արտաշես Բ", "Տիգրան Մեծ", "Արշակ Բ"],
    correct: 0
  },
  {
    id: 14,
    level: "medium",
    question: "Ո՞ր թվականին է կնքվել Նվարսակի պայմանագիրը։",
    answers: ["451 թ.", "484 թ.", "387 թ.", "428 թ."],
    correct: 1
  },
  {
    id: 15,
    level: "medium",
    question: "Ո՞վ է գրել «Վարդանանք» պատմավեպը։",
    answers: ["Րաֆֆի", "Դերենիկ Դեմիրճյան", "Մուրացան", "Ակսել Բակունց"],
    correct: 1
  },
  {
    id: 16,
    level: "medium",
    question: "Ո՞ր քաղաքն էր Բագրատունյաց Հայաստանի մայրաքաղաքը Աշոտ Գ-ի օրոք։",
    answers: ["Դվին", "Կարս", "Անի", "Վան"],
    correct: 2
  },
  {
    id: 17,
    level: "medium",
    question: "Ո՞ր թվականին է Հայաստանը դարձել ՄԱԿ-ի անդամ։",
    answers: ["1991 թ.", "1992 թ.", "1993 թ.", "1994 թ."],
    correct: 1
  },
  {
    id: 18,
    level: "medium",
    question: "Ո՞վ է հիմնադրել Հայոց կաթողիկոսության կենտրոնը Վաղարշապատում։",
    answers: ["Գրիգոր Լուսավորիչ", "Ներսես Մեծ", "Մեսրոպ Մաշտոց", "Սահակ Պարթև"],
    correct: 0
  },
  {
    id: 19,
    level: "medium",
    question: "Ո՞ր թվականին է տեղի ունեցել Սարդարապատի ճակատամարտը։",
    answers: ["1915 թ.", "1917 թ.", "1918 թ.", "1920 թ."],
    correct: 2
  },
  {
    id: 20,
    level: "medium",
    question: "Ո՞ր պատմիչն է գրել «Հայոց պատմություն» աշխատությունը՝ նկարագրելով 5-րդ դարի իրադարձությունները։",
    answers: ["Փավստոս Բուզանդ", "Մովսես Խորենացի", "Եղիշե", "Սեբեոս"],
    correct: 2
  },
  {
    id: 21,
    level: "hard",
    question: "Ո՞ր թվականին է Հայաստանը բաժանվել Հռոմեական կայսրության և Սասանյան Պարսկաստանի միջև։",
    answers: ["301 թ.", "387 թ.", "405 թ.", "428 թ."],
    correct: 1
  },
  {
    id: 22,
    level: "hard",
    question: "Ո՞ր արքայի օրոք է տեղի ունեցել Ձիրավի ճակատամարտը։",
    answers: ["Տրդատ Գ", "Արշակ Բ", "Պապ թագավոր", "Խոսրով Գ"],
    correct: 2
  },
  {
    id: 23,
    level: "hard",
    question: "Ո՞վ է եղել «Դավիթ Անհաղթ» փիլիսոփայական դպրոցի նշանավոր ներկայացուցիչը։",
    answers: ["Դավիթ Անհաղթ", "Անանիա Շիրակացի", "Եզնիկ Կողբացի", "Գրիգոր Նարեկացի"],
    correct: 0
  },
  {
    id: 24,
    level: "hard",
    question: "Ո՞ր թվականին է անկում ապրել Անիի Բագրատունյաց թագավորությունը։",
    answers: ["1001 թ.", "1021 թ.", "1045 թ.", "1064 թ."],
    correct: 2
  },
  {
    id: 25,
    level: "hard",
    question: "Ո՞ր արքայի օրոք է կառուցվել Զվարթնոցի տաճարը։",
    answers: ["Աշոտ Բ", "Տրդատ Գ", "Ներսես Գ Տայեցի", "Գագիկ Ա"],
    correct: 2
  },
  {
    id: 26,
    level: "hard",
    question: "Ո՞վ է հեղինակել «Ողբ մատյանի» ստեղծագործությունը։",
    answers: ["Գրիգոր Նարեկացի", "Ներսես Շնորհալի", "Ներսես Լամբրոնացի", "Խաչատուր Կեչառեցի"],
    correct: 0
  },
  {
    id: 27,
    level: "hard",
    question: "Ո՞ր թվականին է հիմնադրվել Կիլիկիայի հայկական թագավորությունը։",
    answers: ["1080 թ.", "1198 թ.", "1375 թ.", "1293 թ."],
    correct: 1
  },
  {
    id: 28,
    level: "hard",
    question: "Ո՞վ է եղել Կիլիկիայի հայկական թագավորության առաջին թագավորը։",
    answers: ["Լևոն Բ", "Ռուբեն Ա", "Թորոս Բ", "Լևոն Ա Մեծագործ"],
    correct: 3
  },
  {
    id: 29,
    level: "hard",
    question: "Ո՞ր պատմիչն է գրել «Պատմություն Հայոց» աշխատությունը՝ նկարագրելով 9-10-րդ դարերի դեպքերը։",
    answers: ["Արիստակես Լաստիվերցի", "Թովմա Արծրունի", "Հովհաննես Դրասխանակերտցի", "Կիրակոս Գանձակեցի"],
    correct: 2
  },
  {
    id: 30,
    level: "hard",
    question: "Ո՞ր թվականին է տեղի ունեցել Բաշ Ապարանի ճակատամարտը։",
    answers: ["1915 թ.", "1917 թ.", "1918 թ.", "1920 թ."],
    correct: 2
  }
];

const levelPoints = {
  easy: 10,
  medium: 20,
  hard: 30
};

const maxScore = questions.reduce(
  (sum, item) => sum + (levelPoints[item.level] ?? 10),
  0
);

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function Harcerr({ onRestart }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [level, setLevel] = useState("easy");
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [gameKey, setGameKey] = useState(0);

  const levelQuestions = useMemo(() => {
    const filtered = questions.filter((item) => item.level === level);
    return shuffleArray(filtered);
  }, [level, gameKey]);

  const harc = levelQuestions[index];

  const easyCount = questions.filter((q) => q.level === "easy").length;
  const mediumCount = questions.filter((q) => q.level === "medium").length;
  const levelOffset =
    level === "easy" ? 0 : level === "medium" ? easyCount : easyCount + mediumCount;
  const overallNumber = levelOffset + index + 1;

  const isLastQuestion = level === "hard" && index === levelQuestions.length - 1;

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setLevel("easy");
    setScore(0);
    setIsFinished(false);
    setGameKey((prev) => prev + 1);
    if (typeof onRestart === "function") {
      onRestart();
    }
  };

  if (isFinished) {
    const percent = Math.round((score / maxScore) * 100);
    const badge =
      percent >= 80
        ? "Պատմության վարպետ"
        : percent >= 50
        ? "Լավ գիտակ"
        : "Սկսնակ հետազոտող";

    return (
      <div className="questions-list">
        <div className="question-card finish-card">
          <div className="finish-trophy">♛</div>
          <span className="finish-badge">{badge}</span>
          <h2>Խաղն ավարտվեց</h2>

          <div className="score-circle">
            <span className="score-big">{score}</span>
            <span className="score-total">/ {maxScore} միավոր</span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${percent}%` }}
            ></div>
          </div>
          <p className="percent-text">{percent}% ճշգրտություն</p>

          <p className="finish-message">
            {percent >= 80
              ? "Հիանալի՛ արդյունք է, դու փայլուն գիտես հայոց պատմությունն ու մշակույթը։"
              : percent >= 50
              ? "Շատ լավ փորձ էր։ Եվս մի քիչ կրկնություն, և կլինես անհաղթելի։"
              : "Հիանալի սկիզբ է։ Փորձիր ևս մեկ անգամ՝ ավելի բարձր միավոր հավաքելու համար։"}
          </p>

          <button className="restart-btn" onClick={handleRestart}>
            ՍԿՍԵԼ ՆՈՐԻՑ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="questions-list">
      <div className="question-card">
        <h3>Հարց {overallNumber} / {questions.length}</h3>
        <h3>Միավորներ՝ {score}</h3>

        <h2>{harc.question}</h2>

        <div className="answers">
          {harc.answers.map((ans, i) => {
            let btnClass = "";
            if (selected !== null) {
              if (i === harc.correct) {
                btnClass = "correct";
              } else if (i === selected) {
                btnClass = "wrong";
              }
            }

            return (
              <button
                key={i}
                className={btnClass}
                onClick={() => {
                  setSelected(i);
                  if (i === harc.correct) {
                    setScore((prev) => prev + (levelPoints[level] ?? 10));
                  }
                }}
                disabled={selected !== null}
              >
                {ans}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <h3>
            {selected === harc.correct
              ? "Ճիշտ պատասխան է։"
              : "Սխալ պատասխան է։"}
          </h3>
        )}

        <button
          className="hajord"
          onClick={() => {
            if (index < levelQuestions.length - 1) {
              setIndex(index + 1);
            } else if (level === "easy") {
              setLevel("medium");
              setIndex(0);
            } else if (level === "medium") {
              setLevel("hard");
              setIndex(0);
            } else {
              setIsFinished(true);
            }
            setSelected(null);
          }}
          disabled={selected === null}
        >
          {isLastQuestion ? "Ավարտել խաղը" : "Հաջորդ հարց"}
        </button>
      </div>
    </div>
  );
}

export default Harcerr;