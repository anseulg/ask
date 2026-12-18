# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
나 혼자 사용한다. 회의 녹음을 글·자막·회의록으로 바꿔야 할 때 개인 업무용으로 쓴다.

## Product Purpose
회의 녹음 파일(m4a, mp3, wav, mp4, webm 등)을 글(txt), 자막(srt/vtt), 요약 회의록(md)으로 변환하는 로컬 도구.
성공 기준: 실습 결과물로 끝까지 완성해, 녹음 → 결과 파일까지 막힘없이 동작하는 것.

## Positioning
글·자막 변환은 OpenAI Whisper가 내 컴퓨터에서 처리해 녹음이 외부로 나가지 않는다. 요약에만 변환된 텍스트를 Claude API로 보낸다(녹음 파일은 보내지 않음).

## Operating Context
Mac/Windows에서 `실행-Mac.command`·`실행-Windows.bat` 더블클릭 또는 `python app.py`로 실행하면 브라우저에 `127.0.0.1:8765` 버튼 화면이 열린다. 파일을 끌어다 놓고 정확도·용어를 고른 뒤 변환하고 결과를 내려받는다. CLI(`transcribe.py`, `summarize.py`, `whisper`)도 있다.

## Capabilities and Constraints
- 변환: Whisper 모델 선택(정확도↔속도), 고유명사 프롬프트(예: 11번가, PDP, AX TF, 지라), 출력 형식 txt/srt/vtt
- 요약: 한눈에 보기 · 주요 논의 · 결정 사항 · 액션 아이템(담당/할 일/기한) · 미결 사항. `ANTHROPIC_API_KEY` 필요
- 이미 만든 txt에서 요약본만 따로 생성 가능
- 화면은 로컬(127.0.0.1)에서만 열림. Python 3.9+, ffmpeg 필요
- 긴 변환 작업 중 진행 로그를 보여 준다

## Brand Commitments
확정된 브랜드명·자산 없음. UI 언어는 한국어, 쉬운 말투(예: "글·자막", "요약본 만들기").

## Evidence on Hand
화면 스크린샷: `meeting-transcribe/docs/screenshot.png`. 실제 회의 녹음 샘플·후기는 저장소에 없으며 지어내지 않는다.

## Product Principles
- 녹음은 내 컴퓨터를 떠나지 않는다. 외부 전송은 요약용 텍스트로만 한정하고 이를 분명히 알린다.
- 비개발자도 더블클릭과 끌어다 놓기만으로 쓸 수 있어야 한다.
- 오래 걸리는 작업은 진행 상황과 결과 위치를 명확히 보여 준다.

## Accessibility & Inclusion
특별히 확정된 요구 없음.
