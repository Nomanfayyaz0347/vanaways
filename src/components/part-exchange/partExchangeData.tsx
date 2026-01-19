import React from 'react';

export interface ProcessItem {
    step: string;
    text: string;
    icon: React.ReactNode;
}

export interface TipItem {
    title: string;
    text: string;
    icon: React.ReactNode;
}

export const processItems: ProcessItem[] = [
    {
        step: "Step 1",
        text: "Give us a call on 01172052030 or contact us via our valuation enquiry to give us an overview of your vehicle. We’ll provide you with a free evaluation based on the information you supply to us.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="101.828" height="101.646" viewBox="0 0 101.828 101.646">
                <g id="Group_7917" data-name="Group 7917" transform="translate(-0.033 0)">
                    <path id="Path_10499" data-name="Path 10499" d="M32.41,32.417a7.09,7.09,0,0,0,0-10.931c-1.95-1.973-3.905-3.905-5.854-5.856s-4.006-4.052-6.043-6.042a7.108,7.108,0,0,0-10.031-.648,7.023,7.023,0,0,0-.648.648" transform="translate(2.791 2.036)" fill="#92b1e0" />
                    <path id="Path_10500" data-name="Path 10500" d="M74.965,74.946a7.136,7.136,0,0,0,.843-10.058,7.021,7.021,0,0,0-.8-.809Q69.029,58.1,63.021,52.106a7.068,7.068,0,0,0-9.969-.711,7.152,7.152,0,0,0-.711.711" transform="translate(14.857 14.098)" fill="#92b1e0" />
                    <path id="Path_10501" data-name="Path 10501" d="M77.594,64.169a7.067,7.067,0,0,0-10.679,0c-2.495,2.477-4.994,4.953-7.448,7.471a1.469,1.469,0,0,1-2.043.384l-.013-.009c-1.616-.878-3.337-1.592-4.889-2.559A77.458,77.458,0,0,1,33.851,52.477a44.271,44.271,0,0,1-6.693-10.72,1.534,1.534,0,0,1,.375-1.973c2.495-2.412,4.93-4.889,7.383-7.365a7.091,7.091,0,0,0,0-10.932c-1.95-1.973-3.905-3.9-5.854-5.854s-4.006-4.052-6.043-6.042a7.106,7.106,0,0,0-10.031-.648,7.023,7.023,0,0,0-.648.648C9.823,12.066,7.41,14.6,4.852,17.036a12.158,12.158,0,0,0-3.817,8.2A34.738,34.738,0,0,0,3.687,40.186,90.877,90.877,0,0,0,19.823,67.061,99.841,99.841,0,0,0,52.886,92.928,47.841,47.841,0,0,0,71.2,98.256a13.424,13.424,0,0,0,11.516-4.386c2.144-2.389,4.555-4.573,6.821-6.862a7.138,7.138,0,0,0,.041-10.867Q83.6,70.164,77.594,64.169Z" transform="translate(0.284 2.035)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10502" data-name="Path 10502" d="M64.062.114A23.179,23.179,0,0,0,47.942,37.25l-1.71,6.379a1.155,1.155,0,0,0,1.415,1.415l6.96-1.864A23.2,23.2,0,1,0,64.062.114" transform="translate(12.258 0)" fill="#114598" />
                    <line id="Line_194" data-name="Line 194" transform="translate(78.651 23.209)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
                    <line id="Line_195" data-name="Line 195" transform="translate(90.206 23.209)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
                    <line id="Line_196" data-name="Line 196" transform="translate(67.096 23.209)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" />
                </g>
            </svg>
        )
    },
    {
        step: "Step 2",
        text: "If you’re satisfied with the provisional evaluation, place an order with us and get the wheels in motion for your shiny new van!",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="71.826" height="102.199" viewBox="0 0 71.826 102.199">
                <g id="Group_7914" data-name="Group 7914" transform="translate(0.575 0.576)">
                    <path id="Path_10485" data-name="Path 10485" d="M62.082,9.666h-31.5a3.318,3.318,0,0,0-3.3,3.34V60.677a21.7,21.7,0,0,1,15.791,18.6h19a3.318,3.318,0,0,0,3.3-3.34V13.006a3.318,3.318,0,0,0-3.3-3.34" transform="translate(-8.867 -3.141)" fill="#92b1e0" />
                    <path id="Path_10486" data-name="Path 10486" d="M78.6,106.055v5.138a5.1,5.1,0,0,1-5.1,5.1H50.885" transform="translate(-16.533 -34.458)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path id="Path_10487" data-name="Path 10487" d="M19.056,57.372V6.1a5.1,5.1,0,0,1,5.1-5.1H63.162a5.1,5.1,0,0,1,5.1,5.1V39.18" transform="translate(-6.191 -0.325)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10488" data-name="Path 10488" d="M19.056,84.5c11.867,0,21.724,9.263,21.724,24.432" transform="translate(-6.191 -27.455)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10489" data-name="Path 10489" d="M53.288,97.552c0,11.3-8.267,18.29-18.5,18.29H26.789A25.789,25.789,0,0,1,1,90.053V50.386s5.626-8.1,12.19,3.375" transform="translate(-0.325 -15.469)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10490" data-name="Path 10490" d="M87.624,100.8h2.813a5.457,5.457,0,0,0,0-10.914H87.624a5.457,5.457,0,0,0,0,10.914" transform="translate(-26.696 -29.205)" fill="#fff" />
                    <path id="Path_10491" data-name="Path 10491" d="M87.624,100.8h2.813a5.457,5.457,0,0,0,0-10.914H87.624a5.457,5.457,0,0,0,0,10.914Z" transform="translate(-26.696 -29.205)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10492" data-name="Path 10492" d="M87.624,84.635h2.813a5.457,5.457,0,0,0,0-10.914H87.624a5.457,5.457,0,0,0,0,10.914" transform="translate(-26.696 -23.952)" fill="#fff" />
                    <path id="Path_10493" data-name="Path 10493" d="M87.624,84.635h2.813a5.457,5.457,0,0,0,0-10.914H87.624a5.457,5.457,0,0,0,0,10.914Z" transform="translate(-26.696 -23.952)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10494" data-name="Path 10494" d="M87.624,68.469h2.813a5.457,5.457,0,0,0,0-10.914H87.624a5.457,5.457,0,0,0,0,10.914" transform="translate(-26.696 -18.7)" fill="#fff" />
                    <path id="Path_10495" data-name="Path 10495" d="M87.624,68.469h2.813a5.457,5.457,0,0,0,0-10.914H87.624a5.457,5.457,0,0,0,0,10.914Z" transform="translate(-26.696 -18.7)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10496" data-name="Path 10496" d="M92.164,49.777l6.111-6.111a5.458,5.458,0,0,0-6.332-8.725" transform="translate(-29.873 -11.16)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10497" data-name="Path 10497" d="M63.061,56.419A13.142,13.142,0,1,1,49.92,43.278,13.141,13.141,0,0,1,63.061,56.419" transform="translate(-13.052 -15.163)" fill="#114598" />
                    <path id="Path_10498" data-name="Path 10498" d="M45.584,59.688l3.639,3.639,8.549-8.548" transform="translate(-14.81 -17.798)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_193" data-name="Line 193" x2="13.83" transform="translate(29.953 12.034)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                </g>
            </svg>
        )
    },
    {
        step: "Step 3",
        text: "Upon delivery of your new vehicle we’ll collect your old one at the same time saving you time and hassle.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="106.123" height="100.809" viewBox="0 0 106.123 100.809">
                <g id="Group_7920" data-name="Group 7920" transform="translate(0.195 -0.001)">
                    <path id="Path_10503" data-name="Path 10503" d="M50.686,72.515H68.823a6.581,6.581,0,1,0,0-13.162H44.456c-12.2-6.313-22.127-4.194-29.341,8.037l12.862,20.2,4.339-1.881a8.88,8.88,0,0,1,3.531-.732H67.885a12.626,12.626,0,0,0,6.972-2.1l26.752-17.71A6.825,6.825,0,1,0,93.727,54.03L74.933,68.375" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10504" data-name="Path 10504" d="M12.939,63.228l17.374,27.9a2.8,2.8,0,0,1-.9,3.855L22.653,99.19a2.8,2.8,0,0,1-3.855-.9L1.424,70.4a2.8,2.8,0,0,1,.9-3.855l6.764-4.211a2.8,2.8,0,0,1,3.855.9" fill="#92b1e0" />
                    <path id="Path_10505" data-name="Path 10505" d="M12.939,63.228l17.374,27.9a2.8,2.8,0,0,1-.9,3.855L22.653,99.19a2.8,2.8,0,0,1-3.855-.9L1.424,70.4a2.8,2.8,0,0,1,.9-3.855l6.764-4.211A2.8,2.8,0,0,1,12.939,63.228Z" fill="none" stroke="#92b1e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path id="Path_10506" data-name="Path 10506" d="M76.2,23.427A23.427,23.427,0,1,1,52.778,0,23.426,23.426,0,0,1,76.2,23.427" fill="#114598" />
                    <g id="Group_7944" data-name="Group 7944" transform="translate(2.261 1.783)">
                        <path id="Path_10507" data-name="Path 10507" d="M50.592,26.775,45.8,31.562l-4.787-4.787" transform="translate(-1 -2.427)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                        <line id="Line_197" data-name="Line 197" y1="12.291" transform="translate(44.805 16.844)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                        <path id="Path_10508" data-name="Path 10508" d="M52.685,18.939l4.787-4.787,4.787,4.787" transform="translate(-1.243 0)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                        <line id="Line_198" data-name="Line 198" y2="12.291" transform="translate(56.229 14.152)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    </g>
                </g>
            </svg>
        )
    }
];

export const maximiseValueTips: TipItem[] = [
    {
        title: "Year",
        text: "You’re more likely to get a better valuation for a newer vehicle, the make and model will also determine this. If your vehicle sells better than others, then expect this to be reflected in the value of your part-exchange.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="86.794" height="88.378" viewBox="0 0 86.794 88.378">
                <g id="Group_7931" data-name="Group 7931" transform="translate(0.202 0.203)">
                    <path id="Path_10512" data-name="Path 10512" d="M50.937,79.412H7.237A6.238,6.238,0,0,1,1,73.173V14.407A6.238,6.238,0,0,1,7.237,8.17H75.175a6.238,6.238,0,0,1,6.238,6.237V53.68" transform="translate(0.048 0.389)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10513" data-name="Path 10513" d="M16.619,8.511a7.511,7.511,0,1,1,7.511,7.511" transform="translate(0.791 0.047)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10514" data-name="Path 10514" d="M48.669,8.511a7.511,7.511,0,1,1,7.511,7.511" transform="translate(2.316 0.047)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_199" data-name="Line 199" x2="64.297" transform="translate(9.224 23.732)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10515" data-name="Path 10515" d="M25.477,40.21a5.886,5.886,0,1,1-5.886-5.886,5.887,5.887,0,0,1,5.886,5.886" transform="translate(0.652 1.633)" fill="#114598" />
                    <path id="Path_10516" data-name="Path 10516" d="M82.792,69.693A14.612,14.612,0,1,1,68.181,55.081,14.612,14.612,0,0,1,82.792,69.693" transform="translate(2.549 2.621)" fill="#114598" />
                    <line id="Line_200" data-name="Line 200" y2="2.055" transform="translate(70.729 57.701)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_201" data-name="Line 201" y2="2.055" transform="translate(70.729 84.87)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_202" data-name="Line 202" x2="2.055" transform="translate(56.117 72.313)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_203" data-name="Line 203" x2="2.055" transform="translate(83.286 72.313)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_204" data-name="Line 204" y2="6.631" transform="translate(70.729 65.682)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_205" data-name="Line 205" x2="4.639" y2="4.094" transform="translate(70.723 72.313)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10517" data-name="Path 10517" d="M43.049,45.739H36.442A2.239,2.239,0,0,1,34.2,43.5V36.892a2.24,2.24,0,0,1,2.24-2.241h6.607a2.24,2.24,0,0,1,2.24,2.241V43.5a2.239,2.239,0,0,1-2.24,2.24" transform="translate(1.627 1.649)" fill="#92b1e0" />
                    <path id="Path_10518" data-name="Path 10518" d="M63.616,45.739H57.009a2.239,2.239,0,0,1-2.24-2.24V36.892a2.24,2.24,0,0,1,2.24-2.241h6.607a2.24,2.24,0,0,1,2.24,2.241V43.5a2.239,2.239,0,0,1-2.24,2.24" transform="translate(2.606 1.649)" fill="#92b1e0" />
                    <path id="Path_10519" data-name="Path 10519" d="M22.551,64.541H15.944a2.239,2.239,0,0,1-2.239-2.24V55.694a2.239,2.239,0,0,1,2.239-2.241h6.607a2.24,2.24,0,0,1,2.24,2.241V62.3a2.239,2.239,0,0,1-2.24,2.24" transform="translate(0.652 2.543)" fill="#92b1e0" />
                    <path id="Path_10520" data-name="Path 10520" d="M43.118,64.541H36.511a2.239,2.239,0,0,1-2.24-2.24V55.694a2.24,2.24,0,0,1,2.24-2.241h6.607a2.24,2.24,0,0,1,2.24,2.241V62.3a2.239,2.239,0,0,1-2.24,2.24" transform="translate(1.631 2.543)" fill="#92b1e0" />
                </g>
            </svg>
        )
    },
    {
        title: "Condition",
        text: "Vehicles that have any interior/exterior cosmetic damage and mechanical faults will have a significant difference in its value. To avoid this, keep your vehicles in a good condition, have regular service intervals and replace any damaged or worn parts.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="86.87" height="84.488" viewBox="0 0 86.87 84.488">
                <g id="Group_7938" data-name="Group 7938" transform="translate(-3.872 0.378)">
                    <path id="Path_10524" data-name="Path 10524" d="M86.722,47.862A36.033,36.033,0,1,1,50.689,11.829,36.033,36.033,0,0,1,86.722,47.862Z" transform="translate(-1.879 -1.517)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10525" data-name="Path 10525" d="M73.572,50.13A20.615,20.615,0,1,1,52.957,29.515,20.614,20.614,0,0,1,73.572,50.13" transform="translate(-4.147 -3.785)" fill="#92b1e0" />
                    <path id="Path_10526" data-name="Path 10526" d="M62.918,51.967A8.123,8.123,0,1,1,54.8,43.845a8.122,8.122,0,0,1,8.122,8.122" transform="translate(-5.985 -5.622)" fill="#114598" />
                    <path id="Path_10527" data-name="Path 10527" d="M42.805,44.067a1.658,1.658,0,1,1-2.265.607,1.658,1.658,0,0,1,2.265-.607" transform="translate(-5.17 -5.622)" fill="#114598" />
                    <path id="Path_10528" data-name="Path 10528" d="M70.345,59.967a1.658,1.658,0,1,1-2.265.607,1.658,1.658,0,0,1,2.265-.607" transform="translate(-8.702 -7.661)" fill="#114598" />
                    <path id="Path_10529" data-name="Path 10529" d="M68.687,44.067a1.658,1.658,0,1,0,2.265.607,1.658,1.658,0,0,0-2.265-.607" transform="translate(-8.702 -5.622)" fill="#114598" />
                    <path id="Path_10530" data-name="Path 10530" d="M41.147,59.967a1.658,1.658,0,1,0,2.265.607,1.658,1.658,0,0,0-2.265-.607" transform="translate(-5.17 -7.661)" fill="#114598" />
                    <path id="Path_10531" data-name="Path 10531" d="M57.4,37.553A1.658,1.658,0,1,1,55.746,35.9,1.658,1.658,0,0,1,57.4,37.553" transform="translate(-6.936 -4.603)" fill="#114598" />
                    <path id="Path_10532" data-name="Path 10532" d="M57.4,69.353a1.658,1.658,0,1,1-1.658-1.658A1.658,1.658,0,0,1,57.4,69.353" transform="translate(-6.936 -8.681)" fill="#114598" />
                    <line id="Line_213" data-name="Line 213" y1="3.06" x2="3.06" transform="translate(48.629 79.282)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_214" data-name="Line 214" y1="4.179" x2="1.12" transform="translate(66.877 73.354)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_215" data-name="Line 215" x1="1.12" y1="4.179" transform="translate(78.866 60.224)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_216" data-name="Line 216" x1="3.06" y1="3.06" transform="translate(81.783 43.285)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_217" data-name="Line 217" x1="4.179" y1="1.12" transform="translate(75.829 27.19)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_218" data-name="Line 218" x1="4.179" y2="1.12" transform="translate(62.486 15.038)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_219" data-name="Line 219" x1="3.06" y2="3.06" transform="translate(45.75 10.312)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_220" data-name="Line 220" x1="1.12" y2="4.179" transform="translate(29.694 15.126)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_221" data-name="Line 221" x2="1.12" y2="4.179" transform="translate(17.569 28.379)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_222" data-name="Line 222" x2="3.06" y2="3.06" transform="translate(12.777 46.345)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_223" data-name="Line 223" x2="4.179" y2="1.12" transform="translate(17.597 64.349)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_224" data-name="Line 224" y1="1.12" x2="4.179" transform="translate(30.624 76.338)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_225" data-name="Line 225" y2="4.649" transform="translate(31.093 0.872)" fill="none" stroke="#92b1e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_226" data-name="Line 226" x2="4.649" transform="translate(28.768 3.197)" fill="none" stroke="#92b1e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_227" data-name="Line 227" y2="4.649" transform="translate(7.196 25.426)" fill="none" stroke="#92b1e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <line id="Line_228" data-name="Line 228" x2="4.649" transform="translate(4.872 27.751)" fill="none" stroke="#92b1e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <line id="Line_229" data-name="Line 229" y2="4.649" transform="translate(87.168 16.782)" fill="none" stroke="#92b1e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <line id="Line_230" data-name="Line 230" x2="4.649" transform="translate(84.843 19.107)" fill="none" stroke="#92b1e0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                </g>
            </svg>
        )
    },
    {
        title: "Owner & Service History",
        text: "Strong service history can help you gain up to 20% more in trade in value as it showcases the vehicle has been kept to good standard of maintenance. In theory, this suggests that there are less things that are likely to go wrong with the vehicle. Similarly, the same rule applies to vehicle ownership.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="93.377" height="89.137" viewBox="0 0 93.377 89.137">
                <g id="Group_7941" data-name="Group 7941" transform="translate(0 0)">
                    <path id="Path_10533" data-name="Path 10533" d="M88.351,24.385H42.956a7.147,7.147,0,0,0-7.146,7.146V74.259A7.146,7.146,0,0,0,42.956,81.4H61.946l14.318,8.531a1.537,1.537,0,0,0,2.324-1.321V81.4h9.764A7.146,7.146,0,0,0,95.5,74.259V31.531A7.147,7.147,0,0,0,88.351,24.385Z" transform="translate(-3.37 -2.295)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path id="Path_10534" data-name="Path 10534" d="M88.351,24.385H42.956a7.147,7.147,0,0,0-7.146,7.146V74.259A7.146,7.146,0,0,0,42.956,81.4H61.946l14.318,8.531a1.537,1.537,0,0,0,2.324-1.321V81.4h9.764A7.146,7.146,0,0,0,95.5,74.259V31.531A7.147,7.147,0,0,0,88.351,24.385Z" transform="translate(-3.37 -2.295)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                    <path id="Path_10535" data-name="Path 10535" d="M26.376,24.007a8.6,8.6,0,0,1,8.6-8.6H59.688V7.146A7.146,7.146,0,0,0,52.541,0H7.146A7.146,7.146,0,0,0,0,7.146V49.874a7.146,7.146,0,0,0,7.146,7.146h5.33v7.21A1.537,1.537,0,0,0,14.8,65.55l11.575-6.9Z" transform="translate(0 0)" fill="#92b1e0" />
                    <path id="Path_10536" data-name="Path 10536" d="M83.117,43.03a.907.907,0,0,0-1.485-.307L76.953,47.4l-2.516-.541L73.9,44.345l4.679-4.679a.907.907,0,0,0-.307-1.485A8.652,8.652,0,0,0,66.743,48.549l-9.586,9.586c-.082,0-.164-.013-.248-.013a6.057,6.057,0,1,0,6.049,6.224l9.792-9.792A8.652,8.652,0,0,0,83.117,43.03M56.909,66.509a2.33,2.33,0,1,1,2.33-2.33,2.33,2.33,0,0,1-2.33,2.33" transform="translate(-4.786 -3.536)" fill="#114598" />
                </g>
            </svg>
        )
    },
    {
        title: "Owner & Service History",
        text: "Strong service history can help you gain up to 20% more in trade in value as it showcases the vehicle has been kept to good standard of maintenance. In theory, this suggests that there are less things that are likely to go wrong with the vehicle. Similarly, the same rule applies to vehicle ownership.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="93.377" height="89.137" viewBox="0 0 93.377 89.137">
                <g id="Group_7941" data-name="Group 7941" transform="translate(0 0)">
                    <path id="Path_10533" data-name="Path 10533" d="M88.351,24.385H42.956a7.147,7.147,0,0,0-7.146,7.146V74.259A7.146,7.146,0,0,0,42.956,81.4H61.946l14.318,8.531a1.537,1.537,0,0,0,2.324-1.321V81.4h9.764A7.146,7.146,0,0,0,95.5,74.259V31.531A7.147,7.147,0,0,0,88.351,24.385Z" transform="translate(-3.37 -2.295)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                    <path id="Path_10534" data-name="Path 10534" d="M88.351,24.385H42.956a7.147,7.147,0,0,0-7.146,7.146V74.259A7.146,7.146,0,0,0,42.956,81.4H61.946l14.318,8.531a1.537,1.537,0,0,0,2.324-1.321V81.4h9.764A7.146,7.146,0,0,0,95.5,74.259V31.531A7.147,7.147,0,0,0,88.351,24.385Z" transform="translate(-3.37 -2.295)" fill="none" stroke="#292a2d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"></path>
                    <path id="Path_10535" data-name="Path 10535" d="M26.376,24.007a8.6,8.6,0,0,1,8.6-8.6H59.688V7.146A7.146,7.146,0,0,0,52.541,0H7.146A7.146,7.146,0,0,0,0,7.146V49.874a7.146,7.146,0,0,0,7.146,7.146h5.33v7.21A1.537,1.537,0,0,0,14.8,65.55l11.575-6.9Z" transform="translate(0 0)" fill="#92b1e0"></path>
                    <path id="Path_10536" data-name="Path 10536" d="M83.117,43.03a.907.907,0,0,0-1.485-.307L76.953,47.4l-2.516-.541L73.9,44.345l4.679-4.679a.907.907,0,0,0-.307-1.485A8.652,8.652,0,0,0,66.743,48.549l-9.586,9.586c-.082,0-.164-.013-.248-.013a6.057,6.057,0,1,0,6.049,6.224l9.792-9.792A8.652,8.652,0,0,0,83.117,43.03M56.909,66.509a2.33,2.33,0,1,1,2.33-2.33,2.33,2.33,0,0,1-2.33,2.33" transform="translate(-4.786 -3.536)" fill="#114598"></path>
                </g>
            </svg>
        )
    }
];
