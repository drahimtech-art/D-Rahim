import { createPortal } from "react-dom"
import { useEffect } from "react"
import DrahimLogo from "/images/loadinAnimationLogo.png"
function PrivacyPolicy({closePopUp}:{closePopUp: (state: boolean)=> void}): React.ReactElement{
//
  useEffect(()=>{
   document.body.style.overflow="hidden";
   return ()=>{
     document.body.style.overflow="";
   }

  }, []);
//
  function getEnglishDateFormart(date: Date): string {
    const monthsOfTheYear = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const dateFormat: string[] = [];
    const DATE = date.toDateString();
    monthsOfTheYear.forEach((m) => {
      if (
        m.toLocaleLowerCase().includes(DATE.split(" ")[1].toLocaleLowerCase())
      ) {
        dateFormat.push(m);
      }
    });
    return `${date.getDate()} ${dateFormat[0]} ${date.getFullYear()}`;
  }

  return createPortal(<article className="w-full h-screen fixed bodyMaxSizing bg-[#41404028] top-0 left-0 right-0 z-100"
            onClick={()=>{ closePopUp(false);}}      
      >
     <div className="w-full h-full flex justify-center items-center">
       <div className="max-w-450 max-h-[1586.620px] w-[95%] min-[1000px]:w-[90%] h-[99%]">
         <div className=" w-full h-full relative  overflow-hidden pl-[20px] pr[20px] min-[1000px]:pl-[60px] pt-[10px] pb-[50px]  min-[1000px]:pr-[60px] rounded-[16px] bg-white   "
             >
              <div className=" overflow-y-scroll  min-w-full h-full scroll-container pr-5 ">
                <div className=" pointer ">
                  <div className="flex w-full justify-end pointer sticky top-0 ">
                    <span className="w-fit h-fit pt-4 pb-1 pl-0.5 pr-0.5 bg-[#ece8e833] rounded-full"
                        onClick={()=>{ closePopUp(false);}}
                     >
                      <i className="fa fa-xmark min-[1000px]:text-[2rem] text-[1.5rem]  pointer"></i>
                      </span>
                      <span className="absolute -ml-14 mt-6 opacity-0 hover:opacity-100 transition-all"
                        onClick={()=>{ closePopUp(false);}}
                      >
                        <h5 className="min-[1000px]:text-[20px] text-[16px] mt-5 font-inter">Close</h5>
                      </span>
                    </div>
                   {/**content**/}
                   <header  className="mt-[20px]">
                     <div className="">
                     <img
                         className="w-fit h-fit max-w-[130px] max-h-[130px] rounded-full"
                         src={DrahimLogo}
                       ></img>
                     </div>
                       <span className="mt-[20px] block">
                       <h5 className="font-semibold font-inter privacy-policy-header-h5">
                         Privacy Policy <strong className=" "style={{ color: "#004a3c"}} >D'rahim Tech Innovation!</strong> 
                       </h5>
                     </span>
                     </header>
                    <section className="mt-[20px] privacy-policy-active-date">
                     <h5><strong className="font-semibold">Effective Date: </strong>{getEnglishDateFormart(new Date())}</h5>
                     <h5><strong className="font-semibold">Last Updated: </strong>{getEnglishDateFormart(new Date())}</h5>
                    </section>
                    <article className="mt-[10px] flex flex-col gap-[20px]" >
                      <section className="privacy-policy-section">
                        <h5 className="font-semibold ">
                          1. Introduction
                        </h5>
                        <p>At Drahim Tech Innovation, we respect your privacy and are committed to protecting your personal information. 
                        </p>
                        <p> This Privacy Policy explains how we collect, use, store, protect and manage your personal information when you visit our website, submit an inquiry, or book a consultation or service through our platform.</p>
                        <p> We handle personal information in accordance with applicable data protection laws, including the Nigeria Data Protection Act (NDPA) 2023</p>
                     </section>
                     <section className="privacy-policy-section">
                       <h5 className="font-semibold font-inter">
                         2. Information We Collect
                       </h5>
                       <p>When you interact with our website or use our booking services, we may collect the following personal information:
                       </p>
                       <ul className="list-disc privacy-policy-ul">
                        <li><strong className="privacy-policy-h5-tag font-semibold">Full Name:</strong> To identify you and personalise our communication</li>
                        <li><strong className="privacy-policy-h5-tag font-semibold">Email Address:</strong> To send booking confirmations, service updates, responses and other relevant communications.        
                        </li>
                        <li><strong className="privacy-policy-h5-tag font-semibold">Phone Number:</strong> To contact you regarding your inquiries, appointments or bookings</li>
                       </ul>
                       <p>We only seek to collect information that is relevant and necessary for these purposes.</p> 
                     </section>
                     <section className="privacy-policy-section">
                       <h5 className="font-semibold font-inter">
                         3. How We Use Your Information
                       </h5>
                       <p>We use the information you provide for the following purposes:</p>
                       <ul className="list-disc privacy-policy-ul">
                         <li>To respond to inquires and request.</li>
                         <li>To process and manage appointment bookings.</li>
                         <li>To send booking confirmations, cancellations and rescheduling notifications.</li>
                         <li>To communicate important information about our services.</li>
                         <li>To improve our customer experience and service delivery.</li>
                         <li>To maintain appropriate business and booking records.</li>
                       </ul>
                       <p>We will not use your personal information for unrelated purposes without an appropriate lawful basis.
                       </p>
                     </section>
                     <section className=" privacy-policy-section">
                       <h5 className="font-semibold font-inter">4. Legal Basis for Processing</h5>
                       <p>Under the Nigeria Data Protection Act 2023, we process your personal information based on applicable lawful grounds, including:
                       </p>
                       <ul className="list-disc privacy-policy-ul">
                         <li><strong>Contractual necessity:</strong> Where processing is necessary to provide a service or fulfill a booking you have requested.
                         </li>
                         <li><strong>Legitimate interests:</strong> Where processing is necessary for reasonable business operations, customer communication and service improvement, provided your rights are respected.
                         </li>
                         <li><strong>Consent:</strong> Where you have freely agreed to a specific use of your personal information, such as receiving promotional emails or marketing messages.
                         </li>
                       </ul>
                       <p>Where we rely on consent, you may withdraw it at any time.
                       </p>
                     </section>
                     <section className="privacy-policy-section">   
                       <h5 className="font-semibold font-inter">5. Sharing of Personal Information</h5>
                       <p>Drahim Tech Innovation does not sell, rent or trade your personal information to third parties.
                       </p>
                       <p>However, we may share relevant information with trusted service providers where necessary to operate our website and deliver our services.
                       </p>
                       <p>These may include:
                       </p>
                       <ul className="list-disc privacy-policy-ul">
                         <li>Website hosting and maintenance providers.</li>
                         <li>Email communication providers.</li>
                         <li>Appointment scheduling and calender platforms.</li>
                         <li>Other technical service providers supporting our operations.</li>
                       </ul>
                       <p>Such providers should only process your information for authorised purposes and must take appropriate measures to protect it.
                       </p>
                       <p>We may also disclose information where required by applicable law of a lawful request from an authorised authority.
                       </p>
                     </section>
                     <section className="privacy-policy-section">
                       <h5 className="font-semibold font-inter " >6. Data Storage and Security</h5>
                       <p>We take reasonable technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, loss or destruction.
                       </p>
                       <p>Access to personal information is limited to authorised individuals and service providers who need it to perform their responsibilities.
                       </p>
                       <p>Although we take reasonable precautions, no method of electronic storage or transmission over the internet can be guaranteed to be completely secure.
                       </p>
                     </section>
                     <section className="privacy-policy-section">
                      <h5 className="font-semibold font-inter ">7. How Long We Keep Your Information
                      </h5>
                       <p>We retain personal information only for as long as necessary to fulfill the purposes for which it was collected.
                       </p>
                       <p>Information relating to inquiries and bookings may be retained for business administration, customer support, record-keeping and legal obligations.
                       </p>
                       <p>When personal information is no longer required, we will take reasonable steps to securely delete or anonymise it
                       </p>
                     </section>
                     <section className="privacy-policy-section">
                       <h5 className="font-semibold font-inter ">8. Your Data Protection Rights
                       </h5>
                       <p>Under applicable Nigerian data protection laws, you have rights regarding your personal information, including:
                       </p>
                       <ul className="list-disc privacy-policy-ul">
                         <li>The right to know how your information is being used.</li>
                         <li>The right to request access to your personal information.</li>
                         <li>The right to request correction of inaccurate or incomplete information.</li>
                         <li>The right to request deletion of your personal information where legally applicable.</li>
                         <li>The right to object to certain forms of data processing.</li>
                         <li>The right to withdraw consent where processing in applicable circumstances.</li>
                         <li>The right to lodge a complaint with the Nigeria Data Protection Commission (NDPC).</li>
                       </ul>
                       <p>To exercise any of these rights, contact us using the details provided below.
                       </p>
                     </section>
                     <section className="privacy-policy-section">
                       <h5 className="font-semibold font-inter ">9. Third-Party Websites and Services</h5>
                       <p>Our website may contain links to third-party websites or services.</p>
                       <p>Drahim Tech Innovation is not responsible for the privacy practices, policies or security measures of external websites. We encourage visitors to review the privacy policies of any third-party platforms they access.
                       </p>
                    </section>
                    <section className="privacy-policy-section">
                       <h5 className="font-semibold font-inter ">10. Changes to This Privacy Policy</h5>
                       <p>We may update this Privacy Policy from time to time to reflect changes in our business operations, website functionality or applicable legal requirements.
                       </p>
                       <p>Any updates will be published on this page, together with the revised effective date.</p>
                    </section>
                    <section className="privacy-policy-section">
                      <h5 className="font-semibold font-inter ">11. Contact Us</h5>
                      <p>if you have questions, concerns or request relating to this Privacy Policy or the handling of your personal information, you can contact us through:
                      </p>
                      <h5 className="font-semibold font-inter ">Business Name: <strong className="font-normal privacy-policy-p-tag">Drahim Tech Innovation </strong></h5>
                      <h5 className="font-semibold font-inter ">Email: <strong className="font-normal privacy-policy-p-tag"><a>Drahimtech@gmail.com</a></strong></h5>
                      <h5 className="font-semibold font-inter ">Website: <strong className="font-normal privacy-policy-p-tag"><a>www.drahimtech.com</a></strong></h5>
                    </section>
                    <section className="privacy-policy-section">
                      <p>We are committed to addressing privacy-related concerns and respecting your data protection rights.
                      </p>
                      <h5 className="font-semibold font-inter ">Drahim Tech Innovation </h5>
                      <p className="font-italic">Building technology with purpose. Protecting the people behind it</p>
                    </section>
                 </article>

               </div>
             </div>
           </div>
         </div>
      </div>
   </article>, 
  document.body)
  };

export default PrivacyPolicy;
