const shoppingReplies = {
  '0': '掌櫃：「絲綢喺呢邊。點開這卷布，先認識海路與航海的線索。」',
  '1': '掌櫃：「睇中瓷器？這隻青瓷碗背後，有一段未完的旅程。」',
  '2': '掌櫃：「航海物件要睇這件碇石。佢曾經係船錨的一部分。」',
  all: '掌櫃：「慢慢睇，每件物品都收著一份海上故事。」'
};

function enterCargo(choice) {
  const recommended = choice === 'all' ? null : choice;
  $('#keeperRecommendation').textContent = shoppingReplies[choice];
  $$('[data-cargo-file]').forEach(object => {
    object.classList.toggle('recommended', object.dataset.cargoFile === recommended);
  });
  page('cargo');
  const cargoScene = $('#cargo .cargo-scene');
  cargoScene.classList.remove('cargo-arrival');
  requestAnimationFrame(() => cargoScene.classList.add('cargo-arrival'));
  const target = recommended === null ? $('#cargoTitle') : $('[data-cargo-file="' + recommended + '"]');
  $('#cargoTitle').setAttribute('tabindex', '-1');
  target.focus({preventScroll: true});
  window.scrollTo({top: 0, behavior: 'auto'});
}

$$('[data-shopping]').forEach(button => {
  button.onclick = () => enterCargo(button.dataset.shopping);
});
$('#backToKeeper').onclick = () => {
  page('welcome');
  $('#welcomeTitle').focus({preventScroll: true});
  window.scrollTo({top: 0, behavior: 'auto'});
};
