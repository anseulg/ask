# EP06 Pokémon Evolution Quiz: source of truth for narration, subtitles and visuals.
# Evolution routes follow the standard (non-regional) line. Regional variants are noted in `note`.

LEVELS = [
    dict(id='easy', ko='쉬움', en='EASY', color='#00FF66', vo_ko='첫 번째 단계, 쉬움!', en_sub='Level 1: Easy!'),
    dict(id='normal', ko='보통', en='NORMAL', color='#176BFF', vo_ko='두 번째 단계, 보통!', en_sub='Level 2: Normal!'),
    dict(id='hard', ko='어려움', en='HARD', color='#FF4242', vo_ko='세 번째 단계, 어려움!', en_sub='Level 3: Hard!'),
    dict(id='expert', ko='전문가', en='EXPERT', color='#FFD700', vo_ko='마지막 단계, 전문가!', en_sub='Final level: Expert!'),
]

# chain_ko / chain_en: first form ... final form. type -> emblem + color in the renderer.
Q = [
    # EASY
    dict(level='easy', chain_ko=['파이리', '리자드', '리자몽'], chain_en=['Charmander', 'Charmeleon', 'Charizard'], type='fire'),
    dict(level='easy', chain_ko=['꼬부기', '어니부기', '거북왕'], chain_en=['Squirtle', 'Wartortle', 'Blastoise'], type='water'),
    dict(level='easy', chain_ko=['이상해씨', '이상해풀', '이상해꽃'], chain_en=['Bulbasaur', 'Ivysaur', 'Venusaur'], type='grass'),
    dict(level='easy', chain_ko=['피카츄', '라이츄'], chain_en=['Pikachu', 'Raichu'], type='electric',
         fact_ko='피카츄는 천둥의돌을 쓰면 라이츄로 진화해요.', fact_en='Pikachu evolves with a Thunder Stone.',
         note='Alolan Raichu exists in the Alola region; standard Raichu used.'),
    dict(level='easy', chain_ko=['잉어킹', '갸라도스'], chain_en=['Magikarp', 'Gyarados'], type='fish',
         fact_ko='약해 보이는 잉어킹이 강한 갸라도스로 변신해요.', fact_en='The weak-looking Magikarp turns into mighty Gyarados.'),
    # NORMAL
    dict(level='normal', chain_ko=['미뇽', '신뇽', '망나뇽'], chain_en=['Dratini', 'Dragonair', 'Dragonite'], type='dragon'),
    dict(level='normal', chain_ko=['고오스', '고우스트', '팬텀'], chain_en=['Gastly', 'Haunter', 'Gengar'], type='ghost',
         fact_ko='고우스트를 통신교환하면 팬텀이 돼요.', fact_en='Trade Haunter and it becomes Gengar.'),
    dict(level='normal', chain_ko=['캐터피', '단데기', '버터플'], chain_en=['Caterpie', 'Metapod', 'Butterfree'], type='bug',
         fact_ko='단데기를 거쳐 아주 빨리 진화해요.', fact_en='It evolves very quickly, by way of Metapod.'),
    dict(level='normal', chain_ko=['뿔충이', '딱충이', '독침붕'], chain_en=['Weedle', 'Kakuna', 'Beedrill'], type='poison'),
    dict(level='normal', chain_ko=['알통몬', '근육몬', '괴력몬'], chain_en=['Machop', 'Machoke', 'Machamp'], type='fighting',
         fact_ko='근육몬을 통신교환하면 괴력몬이 돼요.', fact_en='Trade Machoke and it becomes Machamp.'),
    # HARD
    dict(level='hard', chain_ko=['애버라스', '데기라스', '마기라스'], chain_en=['Larvitar', 'Pupitar', 'Tyranitar'], type='rock'),
    dict(level='hard', chain_ko=['아공이', '쉘곤', '보만다'], chain_en=['Bagon', 'Shelgon', 'Salamence'], type='wing',
         fact_ko='하늘을 날고 싶던 아공이가 드디어 날개를 얻어요.', fact_en='Bagon dreamed of flying, and Salamence finally has wings.'),
    dict(level='hard', chain_ko=['메탕', '메탕구', '메타그로스'], chain_en=['Beldum', 'Metang', 'Metagross'], type='steel'),
    dict(level='hard', chain_ko=['딥상어동', '한바이트', '한카리아스'], chain_en=['Gible', 'Gabite', 'Garchomp'], type='ground'),
    dict(level='hard', chain_ko=['리오르', '루카리오'], chain_en=['Riolu', 'Lucario'], type='aura',
         fact_ko='친밀도가 높은 리오르가 낮에 레벨업하면 진화해요.', fact_en='A Riolu with high friendship evolves when it levels up during the day.'),
    # EXPERT
    dict(level='expert', chain_ko=['모노두', '디헤드', '삼삼드래'], chain_en=['Deino', 'Zweilous', 'Hydreigon'], type='dark'),
    dict(level='expert', chain_ko=['미끄메라', '미끄네일', '미끄래곤'], chain_en=['Goomy', 'Sliggoo', 'Goodra'], type='slime',
         fact_ko='비 오는 날 레벨업해야 하는 특별한 진화예요.', fact_en='A special evolution: Sliggoo must level up in the rain.',
         note='Hisuian Sliggoo/Goodra exist in Legends: Arceus; standard line used.'),
    dict(level='expert', chain_ko=['짜랑꼬', '짜랑고우', '짜랑고우거'], chain_en=['Jangmo-o', 'Hakamo-o', 'Kommo-o'], type='scale'),
    dict(level='expert', chain_ko=['드래꼰', '드래런치', '드래펄트'], chain_en=['Dreepy', 'Drakloak', 'Dragapult'], type='phantom'),
    dict(level='expert', chain_ko=['드니차', '드니꽁', '드닐레이브'], chain_en=['Frigibax', 'Arctibax', 'Baxcalibur'], type='ice'),
]

NUM_KO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구', '십', '십일', '십이', '십삼', '십사', '십오', '십육', '십칠', '십팔', '십구', '이십']


def line_q(i, q):
    ko = f"{i}번! {q['chain_ko'][0]}의 최종 진화형은?"
    en = f"Q{i}. What is {q['chain_en'][0]}'s final evolution?"
    return ko, en


def line_a(q):
    fin_ko, fin_en = q['chain_ko'][-1], q['chain_en'][-1]
    if 'fact_ko' in q:
        ko = f"정답은 {fin_ko}! {q['fact_ko']}"
        en = f"It's {fin_en}! {q['fact_en']}"
    else:  # the evolution chain is shown on screen; narration stays short
        ko = f"정답은 {fin_ko}!"
        en = f"It's {fin_en}!"
    return ko, en


INTRO = [
    ('첫 번째 모습만 보고, 최종 진화형을 맞힐 수 있을까요?', 'Can you name the final evolution from the first form alone?'),
    ('쉬움부터 전문가까지 스무 문제! 몇 개 맞히는지 세어 보세요!', '20 questions, from Easy to Expert. Keep count of your score!'),
]
OUTRO = [
    ('몇 문제 맞혔나요? 스무 문제 다 맞혔다면 진짜 포켓몬 마스터!', 'How many did you get? 20 out of 20 makes you a true Pokémon Master!'),
    ('내 점수를 댓글로 남겨 주세요! 다음 편은 포켓몬 타입 상성 퀴즈!', 'Drop your score in the comments! Next up: the Pokémon Type Matchup Quiz!'),
]
END = ('좋아요 구독 꾹꾹! 오빤 레오빠 스타일!', 'Like and subscribe! LeoPpa style!')

SCORES = [
    ('0~5', '포켓몬 새싹', 'Rookie'),
    ('6~10', '포켓몬 트레이너', 'Trainer'),
    ('11~15', '체육관 관장', 'Gym Leader'),
    ('16~19', '챔피언', 'Champion'),
    ('20', '포켓몬 마스터', 'Pokémon Master'),
]
