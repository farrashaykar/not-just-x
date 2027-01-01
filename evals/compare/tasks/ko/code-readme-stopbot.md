---
domain: code
register: 오픈소스 CLI 저장소 README, 개발자 대상 합니다체
request: 사내에서 쓰던 버스 도착 알림 CLI를 공개하려고 README를 썼어요. 기능과 설치 방법은 그대로 두고, 과장된 문구만 줄여서 실제 저장소 README처럼 다듬어 주세요.
writer: assistant-authored fixture (not a native human draft; pending native review)
facts:
- 프로젝트 이름은 stopbot :: stopbot
- Python 3.11 이상 필요 :: Python 3.11 이상
- 설치 명령은 pip install stopbot-kr :: pip install stopbot-kr
- 실행 예시는 stopbot watch 143 :: stopbot watch 143
- 버스 도착 5분 전에 텔레그램으로 알림 :: 5분 전 | 텔레그램
- API 키는 환경변수 STOPBOT_KEY에 설정 :: STOPBOT_KEY
- 최신 버전은 v0.4.2, 2026년 3월 8일 공개 :: v0.4.2 | 2026년 3월 8일
- 라이선스는 MIT :: MIT
avoid:
- 실제 다운로드 수나 사용자 수
- 지원하는 정류장 수나 도시 목록
- 기여자 이름이나 후원 계좌
- 윈도우나 맥 지원 여부
---
# stopbot

stopbot은 버스 도착 시간을 확인해서 텔레그램으로 알려 주는 강력한 CLI 도구입니다. 복잡한 설정 없이 누구나 쉽게 사용할 수 있으며, 바쁜 아침 시간을 혁신적으로 바꿔 줍니다.

## 요구 사항
- Python 3.11 이상
- 텔레그램 봇 토큰

## 설치
```bash
pip install stopbot-kr
```

## 사용법
먼저 텔레그램 봇 토큰을 환경변수 STOPBOT_KEY에 설정합니다.
```bash
export STOPBOT_KEY=your_token
stopbot watch 143
```
`stopbot watch 143`처럼 버스 번호를 인자로 넣으면 실행됩니다. 버스가 도착하기 5분 전에 텔레그램으로 알림을 보내 줍니다. 지금 바로 시작해 보세요!

## 변경 사항
최신 버전은 v0.4.2이며 2026년 3월 8일에 공개했습니다.

## 라이선스
MIT 라이선스를 따릅니다. 버그를 발견하시면 이슈로 알려 주세요. 여러분의 많은 관심과 기여 부탁드립니다!
