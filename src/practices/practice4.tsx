export const Practice4 = () => {
  const calcTotalFee = (num) => {
    const Total = num * 1.1;
    console.log(Total);
  };

  const onClickPractice = () => calcTotalFee(1000);

  return (
    <div>
      <p>練習問題:設定ファイルを触ってみる</p>
      <button onClick={onClickPractice}>練習問題4を実行</button>
    </div>
  );
};
