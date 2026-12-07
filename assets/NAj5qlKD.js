import{j as e}from"./3BkaYIvn.js";import{B as o}from"./Det1Gygs.js";import{C as a}from"./CazIkOHC.js";import{T as x,U as p,a as h,b as t}from"./C3inhIaF.js";import{C as c}from"./xWR5SB55.js";import{D as f}from"./DjIAnqZ2.js";import{D as j,T as b,a as d,b as n,c as u,d as l}from"./BfpfGLh4.js";import{a as N}from"./DjHTwM7A.js";import"./CHUnPwmt.js";import"./C1ZANiOG.js";import"./BVouOTea.js";import"./DinNfUsZ.js";import"./Dpnfcd6L.js";import"./6ERz7EOx.js";const _=[{method:"GET",path:"/v1/deals"},{method:"GET",path:"/v1/deals/company-s",selected:!0},{method:"GET",path:"/v1/funds/:id/valuations"},{method:"GET",path:"/v1/holdings?client_ref=A-10421"},{method:"GET",path:"/v1/events"},{method:"CSV",path:"/v1/exports/holdings.csv"}],v=`{
  "deal_id": "company-s",
  "name": "Company S",
  "stage": "fundraising",
  "security": "common_secondary",
  "block_usd": 10000000,
  "allocation": {
    "broker": "anchor-securities",
    "usd": 4000000,
    "remaining_usd": 1600000
  },
  "price": {
    "purchase_usd": 42.00,
    "last_round_usd": 48.00,
    "discount_pct": 12.5
  },
  "fees": {
    "spv_upfront_pct": 1.5,
    "mgmt_pct_per_year": 1.0,
    "sales_pct": 1.0,
    "carry_pct": 10
  },
  "close_date": "2027-03-14",
  "demo": true
}`,y=[{at:"2026.12.02 09:14",event:"company.ipo_filed",body:"Company A 상장 신청"},{at:"2026.11.28 18:02",event:"valuation.updated",body:"Company A 피더 3분기 평가"},{at:"2026.11.20 10:31",event:"deal.stage_changed",body:"Company S 심의 → 모집"},{at:"2026.11.12 14:47",event:"deal.created",body:"Company D 배정 제안"}],g=["search_deals","get_deal","get_fund_report","get_client_holdings"],k=`$ 신규 서비스 deals list --broker anchor-securities
DEAL           STAGE         ALLOCATION   CLOSE
company-s      fundraising   $142M        2027-03-14
meridian-pay   review        $267M        2027-04-02
orbitline      holding       $267M        -

$ 신규 서비스 report generate --fund orbitline-feeder --quarter 2026Q3 --format pdf
✓ report saved: orbitline-feeder_2026Q3.pdf`,r="flex items-center gap-2.5 border-b py-2.5 font-mono text-caption last:border-0";function i({children:s}){return e.jsx("p",{className:"mb-3.5 text-lead font-bold text-ink",children:s})}function R(){return e.jsxs("main",{className:"mx-auto max-w-[1160px] px-4 pb-14 pt-8 md:px-7",children:[e.jsxs("div",{className:"mb-2 flex flex-wrap items-end justify-between gap-3",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-caption font-semibold text-ink-soft",children:"앵커증권 · 디지털·IT"}),e.jsx("h1",{className:"mt-1 text-[28px] font-bold text-ink",children:"연동 콘솔"}),e.jsx("p",{className:"mt-1.5 text-body text-ink-soft",children:"화면에서 본 숫자가 그대로 API, 웹훅, MCP, CLI로 나갑니다."})]}),e.jsx(f,{children:"참고 자료 · 예시 응답"})]}),e.jsxs(x,{defaultValue:"api",children:[e.jsx(p,{className:"mb-5 mt-4 gap-5",children:[["api","API"],["hook","웹훅"],["mcp","MCP"],["cli","CLI"]].map(([s,m])=>e.jsx(h,{value:s,className:"px-1 font-semibold text-ink-soft",children:m},s))}),e.jsx(t,{value:"api",className:"mt-0",children:e.jsxs("div",{className:"flex flex-wrap items-start gap-5",children:[e.jsxs(a,{className:"min-w-0 flex-[1_1_360px] p-6",children:[e.jsx(i,{children:"엔드포인트"}),_.map(s=>e.jsxs("div",{className:N(r,s.selected&&"-mx-2 rounded-md bg-surface-subtle px-2"),children:[e.jsx(o,{variant:s.method==="GET"?"success":"neutral",className:"font-sans font-semibold",children:s.method}),s.path]},s.path)),e.jsx("p",{className:"mt-3 text-caption text-ink-soft",children:"인증: 증권사별 API 키 · 조회 전용 · 고객 개인정보 없음"})]}),e.jsxs("div",{className:"min-w-0 flex-[999_1_480px]",children:[e.jsx("p",{className:"mb-2 text-caption font-semibold text-ink-soft",children:"응답 · GET /v1/deals/company-s"}),e.jsx(c,{label:"GET /v1/deals/company-s 응답 예시",children:v})]})]})}),e.jsx(t,{value:"hook",className:"mt-0",children:e.jsxs(a,{className:"p-6",children:[e.jsx(i,{children:"웹훅 이벤트 로그 · https://api.anchor-sec.example/hooks/신규 서비스"}),e.jsxs(j,{className:"text-caption",children:[e.jsx(b,{children:e.jsxs(d,{children:[e.jsx(n,{className:"font-semibold text-ink-soft",children:"시각"}),e.jsx(n,{className:"font-semibold text-ink-soft",children:"이벤트"}),e.jsx(n,{className:"font-semibold text-ink-soft",children:"내용"}),e.jsx(n,{className:"font-semibold text-ink-soft",children:"전송"})]})}),e.jsx(u,{children:y.map(s=>e.jsxs(d,{children:[e.jsx(l,{className:"whitespace-nowrap py-[11px] text-caption text-ink",children:s.at}),e.jsx(l,{className:"py-[11px] text-caption text-ink",children:e.jsx("code",{className:"font-mono",children:s.event})}),e.jsx(l,{className:"py-[11px] text-caption text-ink",children:s.body}),e.jsx(l,{className:"py-[11px]",children:e.jsx(o,{variant:"success",className:"font-semibold",children:"200"})})]},s.at))})]}),e.jsx("p",{className:"mt-3 text-caption text-ink-soft",children:"서명 헤더로 위변조 확인 · 실패 시 재전송"})]})}),e.jsx(t,{value:"mcp",className:"mt-0",children:e.jsxs("div",{className:"flex flex-wrap items-start gap-5",children:[e.jsxs(a,{className:"min-w-0 flex-[1_1_320px] p-6",children:[e.jsx(i,{children:"MCP 도구 (조회 전용)"}),g.map(s=>e.jsx("div",{className:r,children:e.jsx("code",{children:s})},s)),e.jsx("p",{className:"mt-3 text-caption text-ink-soft",children:"주문·청약 기능 없음 · 증권사별 권한 범위 · 모든 조회 감사 로그"})]}),e.jsxs(a,{className:"min-w-0 flex-[999_1_480px] p-6",children:[e.jsx(i,{children:"PB의 AI 비서 대화 예시"}),e.jsx("div",{className:"mb-2.5 ml-auto max-w-[80%] rounded-[10px] bg-surface-subtle px-3.5 py-3 text-body text-ink",children:"A-10421 고객 미국 비상장 펀드 현황이랑 상장 일정 정리해줘"}),e.jsxs("div",{className:"max-w-[90%] rounded-[10px] border px-3.5 py-3 text-body leading-[1.7] text-ink",children:[e.jsx("span",{className:"text-caption text-ink-soft",children:"get_client_holdings · get_fund_report 호출"}),e.jsx("br",{}),"Company A 피더 5.0억원 투자, 3분기 추정 평가액 6.4억원(+28%). 12월 2일 상장 신청을 마쳤고 공모가는 미정입니다. 상장 후 180일 락업이 끝나면 매도와 분배가 진행됩니다."]})]})]})}),e.jsxs(t,{value:"cli",className:"mt-0",children:[e.jsx(c,{label:"신규 서비스 CLI 사용 예시",children:k}),e.jsx("p",{className:"mt-3 text-caption text-ink-soft",children:"AA 팀의 딜 리포트 작업과 증권사 개발자의 연동 테스트에 사용"})]})]})]})}export{R as default};
