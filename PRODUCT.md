# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
나 혼자 사용한다. PM 과정 실습에서 기획부터 구현까지 직접 해 보는 개인 실습자가 주 사용자이자 유일한 사용자다.

## Product Purpose
회원가입·로그인 후 짧은 글을 저장하고, 모든 글을 최신순 피드로 보는 간단한 게시판. PM 과정(pmcamp) 실습용 샘플에서 출발했다.
성공 기준: 실습 결과물을 끝까지 완성하는 것. 실제 운영 서비스나 지속 사용은 목표가 아니다.

## Positioning
차별화 포지셔닝은 정의하지 않았다(실습용). 외부 사용자 대상 주장을 만들지 않는다.

## Operating Context
로컬 또는 실습용 PHP + MySQL 서버에서 브라우저로 사용한다. 데모·실습 과정에서 화면을 직접 써 보고 고쳐 보는 것이 주된 사용 장면이다.

## Capabilities and Constraints
- 페이지: `index.php`(글 작성 폼 + 피드), `login.php`, `signup.php`, `logout.php`, `save.php`(Ajax 저장)
- 로그인: 아이디/비밀번호, Facebook 인증(`login.php`)
- 스택: PHP(PDO/MySQL, `config.php`에서 DB 설정), Bootstrap 3.3 + jQuery(bower), 공통 레이아웃 `header.php`/`footer.php`
- UI 용어는 한국어(저장하기, 로그인, 로그아웃, 회원가입)
- 미정: 검색, 드롭다운 메뉴, 브랜드명("Brand")은 Bootstrap 기본 예시 그대로 남아 있으며 실제 기능·이름은 정해지지 않음

## Brand Commitments
확정된 브랜드명·보이스·자산 없음.

## Evidence on Hand
실제 콘텐츠·사용자 데이터·후기 없음. 데모 문구나 수치를 지어내지 않는다.

## Product Principles
- 실습을 끝까지 완성하는 것이 우선이다. 범위는 작게 유지한다.
- 기존 기능(가입·로그인·작성·피드)은 동작을 유지한 채 개선한다.
- 한 사람이 이해하고 손볼 수 있는 단순한 구조를 지킨다.
