module.exports=[14747,(a,b,c)=>{b.exports=a.x("path",()=>require("path"))},4720,a=>{"use strict";let b=(0,a.i(70106).default)("file-text",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);a.s(["FileText",()=>b],4720)},71931,a=>{"use strict";let b=(0,a.i(70106).default)("printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);a.s(["Printer",()=>b],71931)},83124,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(94988),e=a.i(622),f=a.i(98621),g=a.i(74614),h=a.i(96221);let i=(0,c.forwardRef)(({className:a,variant:c="primary",size:d="md",isLoading:e,children:i,disabled:j,...k},l)=>(0,b.jsxs)("button",{className:function(...a){return(0,g.twMerge)((0,f.clsx)(a))}("inline-flex items-center justify-center font-medium transition-all duration-200 select-none disabled:opacity-50 disabled:pointer-events-none",{primary:"bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 active:scale-[0.98] ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary",secondary:"bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 active:scale-[0.98] ring-offset-2 focus-visible:ring-2 focus-visible:ring-secondary",outline:"bg-background text-foreground border border-input hover:bg-accent hover:text-accent-foreground active:scale-[0.98] ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary",ghost:"bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground active:scale-[0.98] ring-offset-2 focus-visible:ring-2 focus-visible:ring-primary"}[c],{sm:"h-9 px-4 text-sm rounded-md",md:"h-11 px-6 text-base rounded-md",lg:"h-14 px-8 text-lg rounded-md"}[d],a),ref:l,disabled:j||e,...k,children:[e&&(0,b.jsx)(h.Loader2,{className:"mr-2 h-4 w-4 animate-spin"}),i]}));i.displayName="Button";var j=a.i(29446),k=a.i(71931),l=a.i(84505),m=a.i(4720),n=a.i(16201),o=a.i(73237),p=a.i(87466);let q=[{value:"gift",label:"Gift Deed"},{value:"sale",label:"Property Sale Agreement"},{value:"rent",label:"Rental Agreement"},{value:"nda",label:"Non Disclosure Agreement"}],r=[{value:"maharashtra",label:"Maharashtra"},{value:"uttarpradesh",label:"Uttar Pradesh"},{value:"delhi",label:"Delhi"}],s={maharashtra:["Execute document on proper stamp paper","PAN and Aadhaar of both parties","Two witnesses","Encumbrance certificate","Sub-registrar appointment"],uttarpradesh:["Stamp duty payment via e-stamp","Property circle rate verification","Seller identity proof","Buyer identity proof","Registration at local sub-registrar"],delhi:["E-stamp duty purchase","Photographs of parties","Property ownership proof","Registration appointment"]};function t({initialDocType:a="gift",initialState:f="maharashtra"}){let[g,h]=(0,c.useState)(a),[t,u]=(0,c.useState)(f),[v,w]=(0,c.useState)(""),[x,y]=(0,c.useState)(""),[z,A]=(0,c.useState)(""),[B,C]=(0,c.useState)(""),[D,E]=(0,c.useState)(""),[F,G]=(0,c.useState)(null);return(0,b.jsxs)("div",{className:"space-y-8",children:[(0,b.jsxs)("div",{className:"bg-white dark:bg-card shadow rounded-xl p-6 border border-border",children:[(0,b.jsxs)("h2",{className:"text-xl font-semibold mb-6 flex items-center gap-2",children:[(0,b.jsx)(m.FileText,{className:"w-5 h-5 text-primary"}),"Generate Legal Document"]}),(0,b.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[(0,b.jsx)(e.Select,{label:"Document Type",options:q,value:g,onChange:a=>h(a.target.value)}),(0,b.jsx)(e.Select,{label:"State",options:r,value:t,onChange:a=>u(a.target.value)}),(0,b.jsx)(d.Input,{label:"Party 1 Name",placeholder:"e.g. John Doe (Seller/Landlord/Donor)",value:v,onChange:a=>w(a.target.value)}),(0,b.jsx)(d.Input,{label:"Party 2 Name",placeholder:"e.g. Jane Doe (Buyer/Tenant/Donee)",value:x,onChange:a=>y(a.target.value)}),(0,b.jsxs)("div",{className:"md:col-span-2",children:[(0,b.jsx)("label",{className:"block text-sm font-medium text-foreground mb-2",children:"Property Address"}),(0,b.jsx)("textarea",{className:"input-field w-full min-h-[100px] py-2 px-3 rounded-md border border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",value:z,onChange:a=>A(a.target.value),placeholder:"Enter full property address"})]}),(0,b.jsx)(d.Input,{label:"Property Value (₹)",type:"number",placeholder:"e.g. 5000000",value:B,onChange:a=>C(a.target.value)})]}),(0,b.jsx)("div",{className:"mt-6",children:(0,b.jsx)(i,{onClick:()=>{let a="",b=parseFloat(B)||0;"gift"===g?a=`
GIFT DEED

This Gift Deed is executed between ${v} (Donor) and ${x} (Donee).

The Donor voluntarily gifts the immovable property located at:

${z}

The approximate market value of the property is ₹${b.toLocaleString("en-IN")}.

The Donee accepts the gift and shall hold the property absolutely.

Signed by:
${v}
${x}

Witness 1:
Witness 2:
      `:"sale"===g?a=`
PROPERTY SALE AGREEMENT

This agreement is made between:

Seller: ${v}
Buyer: ${x}

Property Address:
${z}

Sale Value:
₹${b.toLocaleString("en-IN")}

The Seller agrees to transfer ownership upon receipt of full consideration.

Signed by both parties.

Seller: ${v}
Buyer: ${x}

Witnesses:
      `:"rent"===g?a=`
RENTAL AGREEMENT

Landlord: ${v}
Tenant: ${x}

Property Address:
${z}

Security deposit and rent shall be agreed between the parties.

Both parties agree to abide by local tenancy laws.

Landlord Signature:
Tenant Signature:
      `:"nda"===g&&(a=`
NON DISCLOSURE AGREEMENT

This agreement is entered between:

${v}
and
${x}

Both parties agree not to disclose confidential information shared
during business discussions.

Signed:

${v}
${x}
      `),E(a);let c=0,d=0;"maharashtra"===t?(c=.05*b,d=3e4):"uttarpradesh"===t?(c=.07*b,d=.01*b):"delhi"===t&&(c=.06*b,d=.01*b),G({stampDuty:c,registrationFee:d})},className:"w-full md:w-auto",children:"Generate Document"})})]}),D&&(0,b.jsxs)("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-8",children:[(0,b.jsx)("div",{className:"lg:col-span-2 space-y-6",children:(0,b.jsxs)("div",{className:"bg-white dark:bg-card shadow rounded-xl p-6 border border-border",children:[(0,b.jsxs)("div",{className:"flex justify-between items-center mb-4",children:[(0,b.jsx)("h3",{className:"text-lg font-semibold",children:"Generated Document"}),(0,b.jsxs)("div",{className:"flex gap-2",children:[(0,b.jsxs)(i,{variant:"outline",size:"sm",onClick:()=>{window.print()},children:[(0,b.jsx)(k.Printer,{className:"w-4 h-4 mr-2"}),"Print"]}),(0,b.jsxs)(i,{variant:"secondary",size:"sm",onClick:()=>{if(!D)return;let a=q.find(a=>a.value===g)?.label||"Legal Document";(0,j.generateLegalPDF)("documentPreview",a)},children:[(0,b.jsx)(l.Download,{className:"w-4 h-4 mr-2"}),"PDF"]})]})]}),(0,b.jsx)("div",{className:"bg-gray-50 dark:bg-secondary/20 p-8 rounded border border-border min-h-[400px]",children:(0,b.jsx)("pre",{id:"documentPreview",className:"whitespace-pre-wrap font-serif text-sm leading-relaxed text-foreground",children:D})})]})}),(0,b.jsxs)("div",{className:"space-y-6",children:[F&&(0,b.jsxs)("div",{className:"bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900 rounded-xl p-6",children:[(0,b.jsxs)("h3",{className:"font-semibold mb-4 flex items-center gap-2 text-blue-900 dark:text-blue-100",children:[(0,b.jsx)(o.Calculator,{className:"w-5 h-5"}),"Estimated Stamp Duty"]}),(0,b.jsxs)("div",{className:"space-y-3",children:[(0,b.jsxs)("div",{className:"flex justify-between text-sm",children:[(0,b.jsx)("span",{className:"text-muted-foreground",children:"Stamp Duty:"}),(0,b.jsxs)("span",{className:"font-medium",children:["₹",F.stampDuty.toLocaleString("en-IN")]})]}),(0,b.jsxs)("div",{className:"flex justify-between text-sm",children:[(0,b.jsx)("span",{className:"text-muted-foreground",children:"Registration Fee:"}),(0,b.jsxs)("span",{className:"font-medium",children:["₹",F.registrationFee.toLocaleString("en-IN")]})]}),(0,b.jsxs)("div",{className:"pt-3 border-t border-blue-200 dark:border-blue-800 flex justify-between font-bold text-blue-900 dark:text-blue-100",children:[(0,b.jsx)("span",{children:"Total:"}),(0,b.jsxs)("span",{children:["₹",(F.stampDuty+F.registrationFee).toLocaleString("en-IN")]})]})]})]}),(0,b.jsxs)("div",{className:"bg-white dark:bg-card border border-border rounded-xl p-6 shadow-sm",children:[(0,b.jsxs)("h3",{className:"font-semibold mb-4 flex items-center gap-2",children:[(0,b.jsx)(p.FileCheck,{className:"w-5 h-5 text-green-600"}),"Registration Checklist"]}),(0,b.jsx)("ul",{className:"space-y-3",children:s[t]?.map((a,c)=>(0,b.jsxs)("li",{className:"flex items-start gap-2 text-sm text-muted-foreground",children:[(0,b.jsx)(n.CheckCircle,{className:"w-4 h-4 text-green-500 mt-0.5 shrink-0"}),(0,b.jsx)("span",{children:a})]},c))})]})]})]})]})}a.s(["default",()=>t],83124)}];

//# sourceMappingURL=%5Broot-of-the-server%5D__a834d43f._.js.map