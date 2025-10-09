import logo from "./../public/logo.png"
import bg from "./../public/bg-cover.png"
import cover from "./../public/cover-img.png"

import img11 from "./../public/manus.png"



function App() {



  return (




  <section>
    {/* Hero section start */}
   <div className="min-h-screen bg-cover relative p-4 sm:p-6 md:p-8 " style={{ backgroundImage: `url(${bg})` }}>

  
  <header className="bg-[#FFFFFF] border-3 rounded-full w-full max-w-7xl mx-auto px-4 py-2 shadow-lg">
    <nav className="flex justify-between items-center">
      {/* Logo */}
      <div className="flex-shrink-0">
        <img src={logo} alt="Logo" className="h-8 sm:h-10" />
      </div>

      {/* Navigation Links (Hidden on small screens, shown on medium/large) */}
      <ul className="hidden lg:flex gap-4 md:gap-10 items-center">
        <li><a href="#" className="text-gray-700 hover:text-[#8E6EFF] transition duration-300">Home</a></li>
        <li><a href="#" className="text-gray-700 hover:text-[#8E6EFF] transition duration-300">Tutorial</a></li>
        <li><a href="#" className="text-gray-700 hover:text-[#8E6EFF] transition duration-300">Service</a></li>
      </ul>

      {/* Sign In Button */}
      <button className="bg-gradient-to-r from-[#654FAE] via-[#C0AFFA] to-[#8E6EFF] px-4 py-2 sm:px-6 sm:py-3 rounded-3xl text-white font-semibold shadow-md hover:shadow-lg transition duration-300">
        Sign In
      </button>
    </nav>
  </header>
  
  {/* --- */}

  {/* Hero Section */}
  <div className="relative flex flex-col lg:flex-row items-center justify-between mt-12 md:mt-16 px-4 md:px-12 max-w-7xl mx-auto">
    
    {/* Left Text Content */}
    <div className="text-center lg:text-left max-w-4xl lg:w-1/2 mx-auto lg:ml-0">
      
      {/* Title */}
      <h1 className="text-[#8E6EFF] text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-tight">
        Marketing That Things
      </h1>
      <h1 className="text-black text-3xl sm:text-5xl lg:text-6xl font-extrabold mt-2 lg:mt-4">
        For You
      </h1>
      
      {/* Paragraph */}
      <p className="mt-4 text-gray-600 max-w-md mx-auto lg:mx-0">
        Adobe uses state-of-the-art learning to message your marketing.
        This is the technique Adobe uses to enhance communication.
      </p>
      
      {/* Action Buttons */}
      <div className="flex justify-center lg:justify-start space-x-3 sm:space-x-4 mt-6">
        <button className="bg-gradient-to-r from-[#654FAE] via-[#C0AFFA] to-[#8E6EFF] px-6 sm:px-9 py-2 sm:py-3 rounded-3xl text-white font-semibold shadow-md hover:shadow-lg transition duration-300">
          Get Started
        </button>
        <button className="border border-[#8E6EFF] text-[#8E6EFF] px-6 sm:px-9 py-2 sm:py-3 rounded-3xl font-semibold hover:bg-[#F3F4F6] transition duration-300">
          Watch Demo
        </button>
      </div>
    </div>

    
    <div className="mt-12 lg:mt-0 lg:w-1/2 lg:relative lg:flex lg:justify-end">
      <img 
        src={cover} 
        alt="Cover Illustration" 
        className="max-w-full h-auto mx-auto lg:mx-0 lg:w-full max-h-[60vh] object-contain" 
      />
    </div>
  </div>
  


  {/* Hero-Next Section */}
  <section>
 
    <button>
      <img src={img11} alt="" />
      
       </button>
  </section>
  
</div>





{/* Hero section end */}
<div>

    <div className="relative min-h-screen pt-24 pb-32 overflow-hidden bg-black">
      
   
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute w-full h-full bg-gradient-to-t from-[#1A0A3A] via-[#0A0518] to-black"></div>
       
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#8A2BE2] blur-[150px] opacity-20"></div>
      </div>
      
      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <h2 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-[#BF95F9] text-center mb-16">
          Services
        </h2>

        {/* Services List - Static Divs */}
        <div className="max-w-4xl mx-auto">
          
          {/* Service Item 1 */}
          <div className="flex justify-between py-8 border-b border-white/10 flex-col md:flex-row">
            <h3 className="text-2xl font-normal w-full md:w-5/12 text-white mb-4 md:mb-0">
              AI Marketing Assistant (Sterling)
            </h3>
            <p className="text-base font-light text-white/70 w-full md:w-6/12">
              Get expert-level marketing guidance in real time. Sterling, your intelligent chatbot assistant, helps you strategize, build campaigns, and refine your content — all through simple conversations.
            </p>
          </div>

          {/* Service Item 2 */}
          <div className="flex justify-between py-8 border-b border-white/10 flex-col md:flex-row">
            <h3 className="text-2xl font-normal w-full md:w-5/12 text-white mb-4 md:mb-0">
              Ad Campaign Automation
            </h3>
            <p className="text-base font-light text-white/70 w-full md:w-6/12">
              Automate the full lifecycle of your ad campaigns — from generating copy and visuals to targeting the right audience and optimizing for performance. Just input your goal, and we'll do the rest.
            </p>
          </div>
          
          {/* Service Item 3 */}
          <div className="flex justify-between py-8 border-b border-white/10 flex-col md:flex-row">
            <h3 className="text-2xl font-normal w-full md:w-5/12 text-white mb-4 md:mb-0">
              Content & Copy Generation
            </h3>
            <p className="text-base font-light text-white/70 w-full md:w-6/12">
              Effortlessly generate high-converting social media posts, emails, and ad copy with AI. Choose from ready-made templates or create content from scratch — fast, relevant, and always on-brand.
            </p>
          </div>

          {/* Service Item 4 */}
          <div className="flex justify-between py-8 border-b border-white/10 flex-col md:flex-row">
            <h3 className="text-2xl font-normal w-full md:w-5/12 text-white mb-4 md:mb-0">
              AI-Powered Feedback Loop
            </h3>
            <p className="text-base font-light text-white/70 w-full md:w-6/12">
              Upload your marketing content and receive instant, actionable insights. Improve clarity, engagement, and messaging based on proven marketing principles and AI analysis.
            </p>
          </div>

          <div className="flex justify-between py-8 flex-col md:flex-row">
            <h3 className="text-2xl font-normal w-full md:w-5/12 text-white mb-4 md:mb-0">
              Marketing Template Library
            </h3>
            <p className="text-base font-light text-white/70 w-full md:w-6/12">
              Access a growing library of customizable marketing templates for every channel — from social media to Google Ads. Save time and stay consistent with proven formats.
            </p>
          </div>
          
        </div>
        
      </div>
    </div>



    {/* driving result sectoins  */}



    
<div>
  <div className="min-h-screen bg-white text-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">
        
     
        <div className="w-full lg:w-5/12 text-center lg:text-left">
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-gray-900 mb-4">
            Driving Results with <br />Smart Marketing
          </h2>
          <p className="text-gray-600 text-lg font-light">
            Here's what our users have achieved with AI <br className="hidden sm:inline" />Marketing Hub.
          </p>
        </div>

        {/* Right Section: Statistics */}
        <div className="w-full lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-x-12 text-center md:text-left">
          
          {/* Stat 1 */}
          <div className="flex flex-col md:flex-row items-center md:items-baseline gap-2">
            <p className="text-5xl font-bold text-gray-900">150,000+</p>
            <span className="text-gray-500 font-light text-base">Campaigns <br/> Created</span>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col md:flex-row items-center md:items-baseline gap-2">
            <p className="text-5xl font-bold text-gray-900">1.2 Million+</p>
            <span className="text-gray-500 font-light text-base">AI Prompts <br/> Run</span>
          </div>
          
          {/* Stat 3 */}
          <div className="flex flex-col md:flex-row items-center md:items-baseline gap-2">
            <p className="text-5xl font-bold text-gray-900">92%</p>
            <span className="text-gray-500 font-light text-base">User <br/> Satisfaction</span>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col md:flex-row items-center md:items-baseline gap-2">
            <p className="text-5xl font-bold text-gray-900">500,000+</p>
            <span className="text-gray-500 font-light text-base">Feedback <br/> Loops</span>
          </div>

          {/* Stat 5 */}
          <div className="flex flex-col md:flex-row items-center md:items-baseline gap-2">
            <p className="text-5xl font-bold text-gray-900">3x</p>
            <span className="text-gray-500 font-light text-base">Average ROI <br/> Boost</span>
          </div>
          
        </div>
      </div>

      {/* Logos Section */}
      <div className="max-w-7xl mx-auto mt-24">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
          
          {/* Logo Item 1 */}
          <div className="flex items-center justify-center p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <span className="text-gray-400 text-lg font-semibold">logoipsum</span>
          </div>
          {/* Logo Item 2 */}
          <div className="flex items-center justify-center p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <span className="text-gray-400 text-lg font-semibold">logoipsum</span>
          </div>
          {/* Logo Item 3 */}
          <div className="flex items-center justify-center p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <span className="text-gray-400 text-lg font-semibold">logoipsum</span>
          </div>
          {/* Logo Item 4 */}
          <div className="flex items-center justify-center p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <span className="text-gray-400 text-lg font-semibold">logoipsum</span>
          </div>
          {/* Logo Item 5 */}
          <div className="flex items-center justify-center p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <span className="text-gray-400 text-lg font-semibold">logoipsum</span>
          </div>
          {/* Logo Item 6 */}
          <div className="flex items-center justify-center p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <span className="text-gray-400 text-lg font-semibold">logoipsum</span>
          </div>
          {/* Logo Item 7 */}
          <div className="flex items-center justify-center p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <span className="text-gray-400 text-lg font-semibold">logoipsum</span>
          </div>
          
        </div>
      </div>
    </div>
</div>




{/* AI marketing sections  */}


<div>

<div className="min-h-screen bg-[#010610] text-white py-24 px-4 sm:px-8 overflow-hidden relative">
      
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute w-full h-full bg-gradient-to-t from-[#1A0A3A] via-transparent to-[#0C0620]"></div>
      </div>

      {/* Main Content Flex Container */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Left Side: Title */}
        <div className="w-full lg:w-5/12">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-white">
            How <span className="font-light text-white/80 "> AI <br />
            Marketing </span> <br />
            Hub Works
          </h2>
        </div>

        {/* Right Side: Stacked Cards Container */}
        <div className="w-full lg:w-7/12 flex flex-col space-y-6">

          {/* Card 1 */}
          <div className="w-full p-0">
            <div className="bg-[#6C7078] p-8 rounded-xl shadow-2xl h-full border border-gray-700">
              <div className="flex flex-col mb-4">
                <div className="flex items-center mb-4">
                  <span className="text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full bg-white text-gray-800 mr-3">1</span>
                  <h3 className="text-lg font-semibold text-[#3900FF]">Understand Your Business</h3>
                </div>
                <p className="text-gray-300 mt-36 leading-relaxed text-lg mt-4">
                  Share your goals and audience with Sterling. He'll tailor a marketing strategy for your business.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-full h-80 p-0">
            <div className="bg-[#6C7078] p-8 rounded-xl shadow-2xl h-full border border-gray-700">
              <div className="flex flex-col mb-4">
                <div className="flex items-center mb-4">
                  <span className="text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full bg-white text-gray-800 mr-3">2</span>
                  <h3 className="text-lg font-semibold text-[##3900FF]">Create Campaign Content</h3>
                </div>
                <p className="text-gray-300 mt-36 leading-relaxed text-lg mt-4">
                  Generate stunning ads, copy, and visuals in minutes, tailored exactly to the strategy defined in step 1.
                </p>
              </div>
            </div>
          </div>
          
          {/* Card 3 */}
          <div className="w-full h-80 p-0">
            <div className="bg-[#6C7078] p-8 rounded-xl shadow-2xl h-full border border-gray-700">
              <div className="flex flex-col mb-4">
                <div className="flex items-center mb-4">
                  <span className="text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full bg-white text-gray-800 mr-3">3</span>
                  <h3 className="text-lg font-semibold text-[#3900FF]">Launch and Automate</h3>
                </div>
                <p className="text-gray-300 mt-36 leading-relaxed text-lg mt-4">
                  Use our integrated tools to launch campaigns automatically and monitor performance across all platforms.
                </p>
              </div>
            </div>
          </div>
          
          {/* Card 4 */}
          <div className="w-full h-80 p-0">
            <div className="bg-[#6C7078] p-8 rounded-xl shadow-2xl h-full border border-gray-700">
              <div className="flex flex-col mb-4">
                <div className="flex items-center mb-4">
                  <span className="text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full bg-white text-gray-800 mr-3">4</span>
                  <h3 className="text-lg font-semibold text-[#3900FF]">Analyze and Optimize</h3>
                </div>
                <p className="text-gray-300 mt-36 leading-relaxed text-lg mt-4">
                  AI continuously analyzes data to suggest real-time optimizations, ensuring maximum return on investment.
                </p>
              </div>
            </div>
          </div>
          
          {/* Card 5 */}
          <div className="w-full h-80 p-0">
            <div className="bg-[#6C7078] p-8 rounded-xl shadow-2xl h-full border border-gray-700">
              <div className="flex flex-col mb-4">
                <div className="flex items-center mb-4">
                  <span className="text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full bg-white text-gray-800 mr-3">5</span>
                  <h3 className="text-lg font-semibold text-[#3900FF]">Scale Your Success</h3>
                </div>
                <p className="text-gray-300 leading-relaxed text-lg mt-36">
                  Apply successful strategies to new markets or products easily using saved templates and successful campaign structures.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  
</div>


    
    </div>

<div>
{/* img section */}
<div>
   <div className="flex flex-col items-center justify-center py-20 bg-white">
    
      <h1 className="text-6xl sm:text-7xl font-extrabold mb-4 text-center">
     
        <span className="text-black inline">Get </span>

    
        <span className="inline text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800">
          Inspiration
        </span>
      </h1>


      <p className="max-w-xl text-center text-gray-700 text-base md:text-lg px-4">
        Lorem ipsum dolor sit amet consectetur. Nulla ornare erat mauris vulputate id ullamcorper mauris ante molestie. Vestibulum amet nibh eget eu.
      </p>
    </div> 



  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">


  <div> <img src="https://i.ibb.co.com/Q70LzDBq/Rectangle-6-1.png" alt="Girls studying in classroom" className="w-full h-[500px]  object-cover rounded-lg" /> </div>


  <div> <img src="https://i.ibb.co.com/PZgGdSvz/Rectangle-7-1.png" alt="Woman with neon lighting" className="w-full   h-[550px] object-cover rounded-lg" /> </div>


  <div> <img src="https://i.ibb.co.com/yFNcn5BB/Rectangle-8.png" alt="Minimalist interior with warm tones" className="w-full h-[520px]  object-cover rounded-lg" /> </div>

  <div> <img src="https://i.ibb.co.com/N6DR9WhX/Rectangle-10.png" alt="City street traffic with neon lights" className="w-full  h-[600px] object-cover rounded-lg" /> </div>


  <div> <img src="https://i.ibb.co.com/XZGDVNfs/Rectangle-9-1.png" alt="Modern living space with plants" className="w-full  mt-10 border-2  object-cover rounded-lg" /> </div>


  <div> <img src="https://i.ibb.co.com/rRp9GP66/Rectangle-11.png" alt="Field of colorful tulips" className="w-full  h-[600px] object-cover rounded-lg" /> </div>


  <div> <img src="https://i.ibb.co.com/TM6msgVb/Rectangle-12.png" alt="Person meditating in water with blue portal" className="w-full  h-[500px] object-cover rounded-lg" /> </div>


  <div> <img src="https://i.ibb.co.com/qLhm5gZs/Rectangle-13.png" alt="Subway station with advertisement" className="w-full h-[550px] mt-10 object-cover rounded-lg"  h-96 /> </div>


  <div> <img src="https://i.ibb.co.com/VYnp5mQ4/Rectangle-14.png" alt="Elegant table setting with flowers" className="w-full h-[620px]  object-cover rounded-lg" /> </div>

</div>

<div className="flex justify-center mt-10 mb-20 gap-5">
  <div className="border-green-500
 p-5 rounded-3xl border w-28 text-center"> More</div>
</div>





</div>

{/* img section */}





</div>

  </section>
  )
}

export default App
