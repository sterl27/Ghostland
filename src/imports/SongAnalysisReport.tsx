import svgPaths from "./svg-kl3by69mm7";
import imgSongAnalysis from "figma:asset/4dcc0e104db799045f20ce7ab2e51ec9e3eee819.png";
import imgImageBackground from "figma:asset/0f5d8d107151a945388f72b20b5efa784e946df5.png";

function SongAnalysis() {
  return (
    <div className="absolute bg-[rgba(152,16,250,0.2)] border-[1.003px] border-[rgba(173,70,255,0.3)] border-solid h-[29.985px] left-[71.99px] rounded-[33660100px] shadow-[0px_0px_15px_0px_rgba(168,85,247,0.3)] top-0 w-[186.194px]" data-name="SongAnalysis">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[16px] left-[91.99px] not-italic text-[#dab2ff] text-[12px] text-center top-[3.98px] tracking-[0.6px] translate-x-[-50%] uppercase">Advanced AI Analysis</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[120.002px] relative shadow-[0px_25px_50px_0px_rgba(0,0,0,0.15)] shrink-0 w-full" data-name="Heading 1">
      <p className="absolute bg-clip-text css-4hzbpn font-['Arial:Black',sans-serif] leading-[60px] left-[165.43px] not-italic text-[60px] text-[rgba(0,0,0,0)] text-center top-[0.97px] tracking-[-3px] translate-x-[-50%] w-[246px]" style={{ WebkitTextFillColor: "transparent", backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(rgb(255, 255, 255) 0%, rgb(161, 161, 161) 100%)" }}>
        SAD SAD CITY
      </p>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex h-[27.994px] items-start relative shrink-0 w-full" data-name="Heading 2">
      <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#a1a1a1] text-[20px] text-center tracking-[4px] uppercase">Ghostland Observatory</p>
    </div>
  );
}

function SongAnalysis1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.994px] h-[155.99px] items-start left-0 top-[53.98px] w-[330.192px]" data-name="SongAnalysis">
      <Heading />
      <Heading1 />
    </div>
  );
}

function Container() {
  return (
    <div className="h-[209.971px] relative shrink-0 w-[330.192px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <SongAnalysis />
        <SongAnalysis1 />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[19.985px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9846 19.9846">
        <g clipPath="url(#clip0_11_237)" id="Icon">
          <path d={svgPaths.p14ac9e80} id="Vector" stroke="var(--stroke-0, #C27AFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66538" />
          <path d="M16.6538 2.49807V5.82884" id="Vector_2" stroke="var(--stroke-0, #C27AFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66538" />
          <path d="M18.3192 4.16346H14.9884" id="Vector_3" stroke="var(--stroke-0, #C27AFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66538" />
          <path d="M3.33076 14.1558V15.8211" id="Vector_4" stroke="var(--stroke-0, #C27AFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66538" />
          <path d="M4.16346 14.9884H2.49807" id="Vector_5" stroke="var(--stroke-0, #C27AFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66538" />
        </g>
        <defs>
          <clipPath id="clip0_11_237">
            <rect fill="white" height="19.9846" width="19.9846" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[19.985px] relative shrink-0 w-[155.551px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="css-ew64yg font-['Arial:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#c27aff] text-[14px] tracking-[0.35px] uppercase">The Central Phrase</p>
      </div>
    </div>
  );
}

function SongAnalysis2() {
  return (
    <div className="content-stretch flex gap-[7.994px] h-[19.985px] items-center relative shrink-0 w-full" data-name="SongAnalysis">
      <Icon />
      <Text />
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute h-[93.152px] left-[24px] top-[42.99px] w-[197.385px]" data-name="Text">
      <p className="absolute css-4hzbpn font-['Arial:Bold_Italic',sans-serif] italic leading-[45px] left-0 text-[#c27aff] text-[36px] top-[-2px] w-[198px]">sad sad city</p>
    </div>
  );
}

function Quote() {
  return (
    <div className="absolute h-[135.002px] left-0 top-0 w-[280.192px]" data-name="Quote">
      <p className="absolute css-4hzbpn font-['Arial:Bold',sans-serif] leading-[45px] left-[24px] not-italic text-[36px] text-white top-[-4.01px] w-[252px]">{`"Ain't no party in a`}</p>
      <Text1 />
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[45px] left-[84.92px] not-italic text-[36px] text-white top-[85.99px]">{`"`}</p>
    </div>
  );
}

function Container1() {
  return <div className="absolute bg-gradient-to-b from-[#ad46ff] h-[135.002px] left-[-15.99px] opacity-50 rounded-[33660100px] to-[rgba(0,0,0,0)] top-0 w-[3.997px]" data-name="Container" />;
}

function SongAnalysis3() {
  return (
    <div className="h-[135.002px] relative shrink-0 w-full" data-name="SongAnalysis">
      <Quote />
      <Container1 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[182.024px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[26px] left-0 not-italic text-[#d4d4d4] text-[16px] top-[-1.99px] w-[272px]">{`This phrase serves as the thematic anchor of the track. Within the context of Ghostland Observatory's high-octane "electro-clash" sound, the phrase introduces a stark contrast between the energetic beat and the underlying lyrical melancholy.`}</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[130.017px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[26px] left-0 not-italic text-[#d4d4d4] text-[16px] top-[-1.99px] w-[256px]">{`It suggests a place where external vibrancy fails to mask internal emptiness, creating a powerful juxtaposition that defines the song's emotional landscape.`}</p>
    </div>
  );
}

function SongAnalysis4() {
  return (
    <div className="content-stretch flex flex-col gap-[15.988px] h-[328.029px] items-start relative shrink-0 w-full" data-name="SongAnalysis">
      <Paragraph />
      <Paragraph1 />
    </div>
  );
}

function Card() {
  return (
    <div className="absolute h-[589.005px] left-0 rounded-[24px] top-0 w-[330.192px]" data-name="Card" style={{ backgroundImage: "linear-gradient(119.275deg, rgba(23, 23, 23, 0.8) 0%, rgba(10, 10, 10, 0.8) 100%)" }}>
      <div className="content-stretch flex flex-col gap-[23.997px] items-start overflow-clip pb-[1.003px] pt-[25px] px-[25px] relative rounded-[inherit] size-full">
        <SongAnalysis2 />
        <SongAnalysis3 />
        <SongAnalysis4 />
      </div>
      <div aria-hidden="true" className="absolute border-[#262626] border-[1.003px] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[19.985px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9846 19.9846">
        <g id="Icon">
          <path d={svgPaths.p30183a40} id="Vector" stroke="var(--stroke-0, #C27AFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66538" />
          <path d={svgPaths.p1599c680} id="Vector_2" stroke="var(--stroke-0, #C27AFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66538" />
          <path d={svgPaths.p193c0200} id="Vector_3" stroke="var(--stroke-0, #C27AFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66538" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[rgba(173,70,255,0.2)] relative rounded-[33660100px] shrink-0 size-[39.985px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#a1a1a1] text-[12px] top-[-2px] tracking-[0.6px] uppercase">Genre</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex h-[19.985px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="css-ew64yg font-['Arial:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-white">Electro-Rock / Synth-Pop</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[35.988px] relative shrink-0 w-[165.128px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container3 />
        <Container4 />
      </div>
    </div>
  );
}

function SongAnalysis5() {
  return (
    <div className="h-[39.985px] relative shrink-0 w-[221.1px]" data-name="SongAnalysis">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[15.988px] items-center relative size-full">
        <Container2 />
        <Container5 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[15.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9877 15.9877">
        <g id="Icon">
          <path d={svgPaths.p1417b0f0} fill="var(--fill-0, black)" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33231" />
        </g>
      </svg>
    </div>
  );
}

function SongAnalysis6() {
  return (
    <div className="bg-white relative rounded-[33660100px] shrink-0 size-[31.991px]" data-name="SongAnalysis">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[1.991px] pr-0 py-0 relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="absolute bg-[rgba(23,23,23,0.6)] h-[89.986px] left-0 rounded-[24px] top-[423.99px] w-[330.192px]" data-name="Card">
      <div className="content-stretch flex items-center justify-between overflow-clip px-[25px] py-[1.003px] relative rounded-[inherit] size-full">
        <SongAnalysis5 />
        <SongAnalysis6 />
      </div>
      <div aria-hidden="true" className="absolute border-[#262626] border-[1.003px] border-solid inset-0 pointer-events-none rounded-[24px]" />
    </div>
  );
}

function SongAnalysis7() {
  return (
    <div className="absolute h-[399.99px] left-0 top-0 w-[330.192px]" data-name="SongAnalysis">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSongAnalysis} />
    </div>
  );
}

function SongAnalysis8() {
  return <div className="absolute bg-gradient-to-b from-black h-[399.99px] left-0 opacity-90 to-[rgba(0,0,0,0)] top-0 via-1/2 via-[rgba(0,0,0,0)] w-[330.192px]" data-name="SongAnalysis" />;
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[15.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9877 15.9877">
        <g clipPath="url(#clip0_11_219)" id="Icon">
          <path d={svgPaths.p1022af80} id="Vector" stroke="var(--stroke-0, #05DF72)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33231" />
          <path d={svgPaths.p1c8e3d80} id="Vector_2" stroke="var(--stroke-0, #05DF72)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33231" />
          <path d={svgPaths.p3460880} id="Vector_3" stroke="var(--stroke-0, #05DF72)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33231" />
        </g>
        <defs>
          <clipPath id="clip0_11_219">
            <rect fill="white" height="15.9877" width="15.9877" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[125.268px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[16px] left-0 not-italic text-[#05df72] text-[12px] top-[-2px] tracking-[0.6px] uppercase">Live Performance</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-[149.25px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.994px] items-center relative size-full">
        <Icon3 />
        <Text2 />
      </div>
    </div>
  );
}

function Container7() {
  return <div className="bg-[#00c950] opacity-100 rounded-[33660100px] shadow-[0px_0px_10px_0px_#22c55e] shrink-0 size-[7.994px]" data-name="Container" />;
}

function Container8() {
  return (
    <div className="h-[16.003px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Container6 />
          <Container7 />
        </div>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[31.991px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[32px] left-0 not-italic text-[24px] text-white top-[-3px]">Artist Insight</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[39.969px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d4d4d4] text-[14px] top-[-2px] w-[278px]">Known for their explosive live shows, the duo combines raw rock energy with synthesized beats.</p>
    </div>
  );
}

function SongAnalysis9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.994px] h-[147.949px] items-start left-0 pb-0 pt-[23.997px] px-[23.997px] top-[252.04px] w-[330.192px]" data-name="SongAnalysis">
      <Container8 />
      <Heading2 />
      <Paragraph2 />
    </div>
  );
}

function Card2() {
  return (
    <div className="absolute bg-[rgba(23,23,23,0.5)] h-[399.99px] left-0 overflow-clip rounded-[24px] top-0 w-[330.192px]" data-name="Card">
      <SongAnalysis7 />
      <SongAnalysis8 />
      <SongAnalysis9 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute h-[513.972px] left-0 top-[613px] w-[330.192px]" data-name="Container">
      <Card1 />
      <Card2 />
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[1126.974px] relative shrink-0 w-[330.192px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Card />
        <Container9 />
      </div>
    </div>
  );
}

function SongAnalysis10() {
  return (
    <div className="absolute bg-black content-stretch flex flex-col gap-[47.994px] h-[1480.928px] items-start left-0 pb-0 pl-[23.997px] pr-0 pt-[47.994px] top-0 w-[378.187px]" data-name="SongAnalysis">
      <Container />
      <Container10 />
    </div>
  );
}

function ImageBackground() {
  return (
    <div className="absolute h-[851.673px] left-0 opacity-60 top-0 w-[378.187px]" data-name="Image (Background)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageBackground} />
    </div>
  );
}

function Container11() {
  return <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0.3)] h-[851.673px] left-0 to-[rgba(0,0,0,0.95)] top-0 via-1/2 via-[rgba(0,0,0,0.6)] w-[378.187px]" data-name="Container" />;
}

function SongAnalysis11() {
  return (
    <div className="absolute h-[851.673px] left-0 top-0 w-[378.187px]" data-name="SongAnalysis">
      <ImageBackground />
      <Container11 />
    </div>
  );
}

function TextInput() {
  return (
    <div className="flex-[1_0_0] h-[39.985px] min-h-px min-w-px relative" data-name="Text Input">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#737373] text-[14px]">Ask more about this song...</p>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[15.988px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%_8.32%_8.33%_8.34%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6557 14.6557">
            <path d={svgPaths.p11ab3600} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33231" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[12.5%_16.67%_70.83%_83.33%]" data-name="Vector">
        <div className="absolute inset-[-25%_-0.67px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.33231 3.99692">
            <path d="M0.666153 0.666153V3.33076" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33231" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[79.17%] left-3/4 right-[8.33%] top-[20.83%]" data-name="Vector">
        <div className="absolute inset-[-0.67px_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.99692 1.33231">
            <path d="M3.33076 0.666153H0.666153" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33231" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[70.83%_83.33%_20.83%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-50%_-0.67px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.33231 2.66461">
            <path d="M0.666153 0.666153V1.99846" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33231" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/4 left-[12.5%] right-[79.17%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-0.67px_-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.66461 1.33231">
            <path d="M1.99846 0.666153H0.666153" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33231" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#9810fa] relative rounded-[33660100px] shrink-0 size-[35.957px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[9.984px] px-[9.984px] relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function SongAnalysis12() {
  return (
    <div className="absolute bg-[rgba(23,23,23,0.9)] content-stretch flex h-[53.966px] items-center left-[15.99px] pl-[25px] pr-[6.991px] py-[1.003px] rounded-[33660100px] top-[765.72px] w-[346.211px]" data-name="SongAnalysis">
      <div aria-hidden="true" className="absolute border-[1.003px] border-[rgba(64,64,64,0.5)] border-solid inset-0 pointer-events-none rounded-[33660100px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
      <TextInput />
      <Button />
    </div>
  );
}

export default function SongAnalysisReport() {
  return (
    <div className="bg-white relative size-full" data-name="Song Analysis Report">
      <SongAnalysis10 />
      <SongAnalysis11 />
      <SongAnalysis12 />
    </div>
  );
}