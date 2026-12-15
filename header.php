<!doctype html>
<html lang="ko">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>PM Camp · 한 줄 보드</title>
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap">
	<link rel="stylesheet" href="bower_components/bootstrap/dist/css/bootstrap.min.css">
	<style>
	:root {
		--color-primary: #475569;
		--color-accent: #2563EB;
		--color-accent-hover: #1D4ED8;
		--color-on-accent: #FFFFFF;
		--color-background: #F8FAFC;
		--color-foreground: #1E293B;
		--color-card: #FFFFFF;
		--color-muted: #EAEFF3;
		--color-muted-foreground: #475569;
		--color-border: #E2E8F0;
		--color-destructive: #DC2626;
		--color-ring: #2563EB;
		--radius: 12px;
		--space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
		--space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px;
		--shadow-sm: 0 1px 2px rgba(15, 23, 42, .06);
		--shadow-md: 0 4px 12px rgba(15, 23, 42, .08);
		--ease: cubic-bezier(.2, .8, .2, 1);
	}
	html { -webkit-text-size-adjust: 100%; }
	body {
		margin: 0;
		font-family: 'Noto Sans KR', system-ui, -apple-system, 'Apple SD Gothic Neo', sans-serif;
		font-size: 16px;
		line-height: 1.6;
		color: var(--color-foreground);
		background: var(--color-background);
		word-break: keep-all;
	}
	a { color: var(--color-accent); }
	a:hover, a:focus { color: var(--color-accent-hover); }
	:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; }
	.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0; }
	.skip-link { position: absolute; left: var(--space-4); top: -100px; z-index: 20; padding: var(--space-2) var(--space-4); background: var(--color-card); border-radius: 8px; box-shadow: var(--shadow-md); }
	.skip-link:focus { top: var(--space-2); }
	.wrap { max-width: 720px; margin: 0 auto; padding: 0 var(--space-4); }

	/* Header */
	.site-header {
		position: sticky; top: 0; z-index: 10;
		background: rgba(248, 250, 252, .9);
		border-bottom: 1px solid var(--color-border);
		backdrop-filter: saturate(180%) blur(8px);
	}
	.site-header .wrap { display: flex; align-items: center; justify-content: space-between; min-height: 60px; }
	.brand { display: inline-flex; align-items: center; gap: var(--space-2); font-weight: 700; font-size: 18px; color: var(--color-foreground); text-decoration: none; }
	.brand:hover, .brand:focus { color: var(--color-foreground); text-decoration: none; }
	.brand svg { color: var(--color-accent); }
	.nav-actions { display: flex; align-items: center; gap: var(--space-2); margin: 0; padding: 0; list-style: none; }

	/* Buttons */
	.btn-ui {
		display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2);
		min-height: 44px; padding: 0 var(--space-4);
		border: 1px solid transparent; border-radius: 10px;
		font: inherit; font-size: 15px; font-weight: 500; line-height: 1;
		text-decoration: none; cursor: pointer;
		transition: background-color .2s var(--ease), border-color .2s var(--ease), color .2s var(--ease), transform .1s var(--ease);
	}
	.btn-ui:hover, .btn-ui:focus { text-decoration: none; }
	.btn-ui:active { transform: scale(.98); }
	.btn-ui[disabled] { opacity: .55; cursor: not-allowed; transform: none; }
	.btn-ui-primary { background: var(--color-accent); color: var(--color-on-accent); }
	.btn-ui-primary:hover, .btn-ui-primary:focus { background: var(--color-accent-hover); color: var(--color-on-accent); }
	.btn-ui-ghost { background: transparent; color: var(--color-foreground); }
	.btn-ui-ghost:hover, .btn-ui-ghost:focus { background: var(--color-muted); color: var(--color-foreground); }
	.btn-ui-outline { background: var(--color-card); color: var(--color-foreground); border-color: var(--color-border); }
	.btn-ui-outline:hover, .btn-ui-outline:focus { border-color: #CBD5E1; background: var(--color-background); color: var(--color-foreground); }

	/* Footer */
	.site-footer { margin-top: var(--space-16); padding: var(--space-8) 0; border-top: 1px solid var(--color-border); color: var(--color-muted-foreground); font-size: 14px; }

	@media (prefers-reduced-motion: reduce) {
		*, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
	}
	</style>
	<script src="bower_components/jquery/dist/jquery.min.js"></script>
	<script src="bower_components/bootstrap/dist/js/bootstrap.min.js"></script>
</head>
<body>
<a class="skip-link" href="#main">본문으로 건너뛰기</a>
<header class="site-header">
	<div class="wrap">
		<a class="brand" href="/">
			<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
			PM Camp
		</a>
		<nav aria-label="계정">
			<ul class="nav-actions">
			<?php if (!empty($_SESSION['login'])) { ?>
				<li><a class="btn-ui btn-ui-ghost" href="/logout.php">로그아웃</a></li>
			<?php } else { ?>
				<li><a class="btn-ui btn-ui-ghost" href="/login.php">로그인</a></li>
				<li><a class="btn-ui btn-ui-primary" href="/signup.php">회원가입</a></li>
			<?php } ?>
			</ul>
		</nav>
	</div>
</header>
