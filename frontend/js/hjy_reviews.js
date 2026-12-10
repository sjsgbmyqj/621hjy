/*
 * 姓名：胡家瑜 | 学号：24001010621 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash
 */
(function hjy_initReviewsPage() {
  const hjy_expandLinks = document.querySelectorAll('.hjy_expand');
  const hjy_voteButtons = document.querySelectorAll('.hjy_action[data-hjy-vote]');

  if (!hjy_expandLinks.length && !hjy_voteButtons.length) {
    console.error('hjy_reviews：未找到可交互元素');
    return;
  }

  hjy_expandLinks.forEach((hjy_link) => {
    hjy_link.addEventListener('click', (hjy_event) => {
      hjy_event.preventDefault();
      const hjy_text = hjy_link.closest('.hjy_review_text');
      if (!hjy_text) {
        console.error('hjy_reviews：未找到评论文本容器');
        return;
      }
      const hjy_short = hjy_text.querySelector('.hjy_text_short');
      const hjy_full = hjy_text.querySelector('.hjy_text_full');
      const hjy_isExpanded = hjy_full.hidden === false;
      hjy_full.hidden = hjy_isExpanded;
      hjy_short.hidden = !hjy_isExpanded;
      hjy_link.textContent = hjy_isExpanded ? '（展开）' : '（收起）';
      console.log('hjy_reviews：评论展开状态', !hjy_isExpanded);
    });
  });

  hjy_voteButtons.forEach((hjy_button) => {
    hjy_button.addEventListener('click', () => {
      const hjy_count = hjy_button.querySelector('.hjy_action_count');
      const hjy_current = Number(hjy_count.textContent);
      const hjy_active = hjy_button.classList.toggle('hjy_action_active');
      hjy_count.textContent = hjy_active ? hjy_current + 1 : hjy_current - 1;
      console.log('hjy_reviews：投票', hjy_button.dataset.hjyVote, hjy_count.textContent);
    });
  });
})();
