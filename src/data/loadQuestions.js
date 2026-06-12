export async function loadQuestions() {
  const [resReal, resFun] = await Promise.all([
    fetch('/data/quiz_real.json'),
    fetch('/data/quiz_fun.json'),
  ]);
  if (!resReal.ok) throw new Error(`Failed to load quiz_real.json: ${resReal.status}`);
  if (!resFun.ok) throw new Error(`Failed to load quiz_fun.json: ${resFun.status}`);

  const [dataReal, dataFun] = await Promise.all([resReal.json(), resFun.json()]);

  const realQuestions = (Array.isArray(dataReal) ? dataReal : dataReal.questions)
    .map(q => ({ ...q, id: `real_${q.id}`, _source: 'real' }));
  const funQuestions = (Array.isArray(dataFun) ? dataFun : dataFun.questions)
    .map(q => ({ ...q, id: `fun_${q.id}`, _source: 'fun' }));

  return { realQuestions, funQuestions };
}
