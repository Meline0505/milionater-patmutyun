
function Skizb({ setSkizb }) {
  return (
    <div className="intro-page">

      <div className="intro-card">

        <div className="intro-symbol">♛</div>

        <h1>ՀԱՅՈՑ ԻՄԱՑՈՒԹՅՈՒՆ</h1>

        <p className="intro-subtitle">
          Ճանաչի՛ր անցյալը, բացահայտի՛ր պատմությունը
        </p>

        <div className="intro-line"></div>

        <h2>Պատրա՞ստ ես մարտահրավերին</h2>

        <p className="intro-description">
          Ստուգի՛ր գիտելիքներդ հայոց պատմության
          և մշակույթի մասին։
        </p>

        <button
          className="intro-start-button"
          onClick={() => setSkizb(true)}
        >
          ՍԿՍԵԼ ԽԱՂԸ
        </button>

        <div className="intro-info">
          <span>30 հարց</span>
          <span>3 մակարդակ</span>
          <span>1 հաղթանակ</span>
        </div>
<p className="author-name">
  Նախագծի հեղինակ՝ Մելինե Մեհրաբյան
</p>
      </div>

    </div>
  );
}

export default Skizb;
