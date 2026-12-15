<?php include 'common.php' ?>
<?php
function e($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function initial($name) { return mb_strtoupper(mb_substr((string)$name, 0, 1, 'UTF-8'), 'UTF-8'); }

$isLoggedIn = !empty($_SESSION['login']);
$myName = '';
if ($isLoggedIn && !empty($_SESSION['user_id'])) {
	$me = $db->prepare('SELECT username FROM users WHERE user_id = ?');
	$me->execute(array($_SESSION['user_id']));
	$myName = (string)$me->fetchColumn();
}

$stmt = $db->query('SELECT posts.content, users.username, users.user_id FROM posts, users WHERE users.user_id = posts.user_id ORDER BY posts.post_id DESC');
$posts = $stmt->fetchAll();
?>
<?php include 'header.php' ?>
<style>
.hero { padding: var(--space-12) 0 var(--space-8); }
.hero h1 { margin: 0 0 var(--space-3); font-size: 32px; font-weight: 700; line-height: 1.3; letter-spacing: -.02em; color: var(--color-foreground); }
.hero p { margin: 0; font-size: 17px; color: var(--color-muted-foreground); max-width: 34em; }
.hero-actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-6); }
@media (min-width: 768px) { .hero { padding-top: var(--space-16); } .hero h1 { font-size: 40px; } }

.card-ui { background: var(--color-card); border: 1px solid var(--color-border); border-radius: var(--radius); box-shadow: var(--shadow-sm); }

.composer { padding: var(--space-4); transition: border-color .2s var(--ease), box-shadow .2s var(--ease); }
.composer:focus-within { border-color: var(--color-accent); box-shadow: 0 0 0 3px rgba(37, 99, 235, .15); }
.composer label { display: block; margin: 0 0 var(--space-2); font-size: 14px; font-weight: 500; color: var(--color-muted-foreground); }
.composer textarea {
	display: block; width: 100%; min-height: 96px; padding: 0; border: 0; resize: vertical;
	font: inherit; font-size: 16px; line-height: 1.6; color: var(--color-foreground); background: transparent;
}
.composer textarea:focus { outline: none; }
.composer textarea::placeholder { color: #94A3B8; }
.composer-bar { display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); margin-top: var(--space-3); padding-top: var(--space-3); border-top: 1px solid var(--color-border); }
.composer-hint { font-size: 13px; color: var(--color-muted-foreground); }
.composer-hint kbd { padding: 1px 6px; font-family: inherit; font-size: 12px; color: var(--color-foreground); background: var(--color-muted); border-radius: 4px; box-shadow: none; }
.composer-status:empty { display: none; }
.composer-status { margin: var(--space-2) 0 0; font-size: 14px; color: var(--color-destructive); }
.spinner { width: 16px; height: 16px; border: 2px solid rgba(255,255,255,.4); border-top-color: #fff; border-radius: 50%; animation: spin .7s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.feed-head { display: flex; align-items: baseline; justify-content: space-between; margin: var(--space-12) 0 var(--space-4); }
.feed-head h2 { margin: 0; font-size: 18px; font-weight: 700; }
.feed-count { font-size: 14px; color: var(--color-muted-foreground); }
.feed { display: flex; flex-direction: column; gap: var(--space-3); margin: 0; padding: 0; list-style: none; }

.post { display: flex; gap: var(--space-3); padding: var(--space-4); }
.post.is-new { animation: post-in .3s var(--ease); }
@keyframes post-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.avatar {
	flex: none; display: inline-flex; align-items: center; justify-content: center;
	width: 40px; height: 40px; border-radius: 50%;
	background: #DBEAFE; color: #1E40AF; font-weight: 700; font-size: 16px;
}
.post-body { min-width: 0; flex: 1; }
.post-author { margin: 0 0 var(--space-1); font-size: 14px; font-weight: 500; color: var(--color-muted-foreground); overflow-wrap: anywhere; }
.post-content { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--color-foreground); }

.empty { padding: var(--space-12) var(--space-6); text-align: center; color: var(--color-muted-foreground); }
.empty svg { color: #94A3B8; margin-bottom: var(--space-3); }
.empty p { margin: 0; }
.empty strong { display: block; margin-bottom: var(--space-1); color: var(--color-foreground); font-size: 16px; }
</style>

<main id="main" class="wrap">
	<section class="hero" aria-labelledby="hero-title">
		<h1 id="hero-title">오늘의 생각을<br>한 줄로 남겨보세요</h1>
		<p>PM과정 동료들과 아이디어, 배운 점, 질문을 가볍게 나누는 공간입니다.</p>
		<?php if (!$isLoggedIn) { ?>
		<div class="hero-actions">
			<a class="btn-ui btn-ui-primary" href="/signup.php">무료로 시작하기</a>
			<a class="btn-ui btn-ui-outline" href="/login.php">로그인</a>
		</div>
		<?php } ?>
	</section>

	<?php if ($isLoggedIn) { ?>
	<form action="/save.php" method="post" class="card-ui composer js-composer" novalidate>
		<label for="post-content">새 글 작성</label>
		<textarea id="post-content" name="content" rows="3" placeholder="무슨 생각을 하고 있나요?" maxlength="1000" aria-describedby="composer-hint composer-status"></textarea>
		<div class="composer-bar">
			<span class="composer-hint" id="composer-hint"><kbd>Ctrl</kbd> + <kbd>Enter</kbd>로 저장</span>
			<button type="submit" class="btn-ui btn-ui-primary btn-save" disabled>
				<span class="btn-label">저장하기</span>
			</button>
		</div>
		<p class="composer-status" id="composer-status" role="status" aria-live="polite"></p>
	</form>
	<?php } ?>

	<section aria-labelledby="feed-title">
		<div class="feed-head">
			<h2 id="feed-title">최근 글</h2>
			<span class="feed-count"><span class="js-count"><?php echo count($posts) ?></span>개</span>
		</div>

		<ul class="feed">
		<?php foreach ($posts as $post) { ?>
			<li class="card-ui post">
				<span class="avatar" aria-hidden="true"><?php echo e(initial($post['username'])) ?></span>
				<div class="post-body">
					<p class="post-author"><?php echo e($post['username']) ?></p>
					<p class="post-content"><?php echo e($post['content']) ?></p>
				</div>
			</li>
		<?php } ?>
		</ul>

		<div class="card-ui empty"<?php if (count($posts)) echo ' hidden' ?>>
			<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
			<p><strong>아직 글이 없어요</strong><?php echo $isLoggedIn ? '첫 번째 글을 남겨보세요.' : '로그인하고 첫 번째 글을 남겨보세요.' ?></p>
		</div>
	</section>
</main>

<?php if ($isLoggedIn) { ?>
<script>
(function () {
	var myName = <?php echo json_encode($myName, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
	var $form = $(".js-composer");
	var $text = $form.find('textarea');
	var $btn = $form.find('.btn-save');
	var $status = $('#composer-status');
	var busy = false;

	function syncButton() { $btn.prop('disabled', busy || !$.trim($text.val())); }
	$text.on('input', syncButton);
	$text.on('keydown', function (ev) {
		if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); $form.trigger('submit'); }
	});

	function renderPost(content) {
		var $li = $('<li class="card-ui post is-new"></li>');
		$('<span class="avatar" aria-hidden="true"></span>').text((myName || '나').charAt(0).toUpperCase()).appendTo($li);
		var $body = $('<div class="post-body"></div>').appendTo($li);
		$('<p class="post-author"></p>').text(myName || '나').appendTo($body);
		$('<p class="post-content"></p>').text(content).appendTo($body);
		return $li;
	}

	$form.on('submit', function (event) {
		event.preventDefault();
		var content = $.trim($text.val());
		if (!content || busy) return;
		busy = true; syncButton();
		$status.text('');
		$btn.find('.btn-label').before('<span class="spinner" aria-hidden="true"></span>').text('저장 중');

		$.ajax({ url: '/save.php', method: 'post', data: { content: content } })
			.done(function () {
				$('.feed').prepend(renderPost(content));
				$('.empty').prop('hidden', true);
				var $count = $('.js-count'); $count.text(parseInt($count.text(), 10) + 1);
				$text.val('').trigger('focus');
			})
			.fail(function () {
				$status.text('저장하지 못했어요. 잠시 후 다시 시도해 주세요.');
			})
			.always(function () {
				busy = false;
				$btn.find('.spinner').remove();
				$btn.find('.btn-label').text('저장하기');
				syncButton();
			});
	});
})();
</script>
<?php } ?>

<?php include 'footer.php' ?>
