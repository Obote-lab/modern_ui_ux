import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";

const features = [
  {
    title: "Intelligent Code Completion",
    description:
      "Our AI-powered code completion tool helps you write code faster and with fewer errors. It provides context-aware suggestions as you type, making it easier to find the right code snippets and functions.",
    codeSnippet: `function handleSubmit(){
      //AI Suggests next line
      const data = await fetch("/api/submit")
      //Auto-complete by AI
      // }`,
      imagePosition: "left",
  },

  {
    title: "Automated Testing",
    description:
      "General Comprehensive test suites automatically.OUr AI analyses your code",
    codeSnippet: `describe("UserAuthentication", () =>{
      //Auto-generate Tests
      it("should login successfully", ()=>{
        //Test Implemention
        })
      })`,
    imagePosition: "right",
  },

  {
    title: "Smart Debugging",
    description:
      "Identify and fix bugs before they reach production.AI-Powered error debugging",
    codeSnippet: `//AI Suggests fix:
    const result = await processData(input)
    //Fixed: Added await keyword`,
    imagePosition: "left",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-16 sm:py-20 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl max-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              Your Complete Development
            </span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              WorkFlow
            </span>
          </h2>
        </div>
        <div className="space-y-16 sn:space-y-20 lg:space-y-32">
          {features.map((features, key) => (
            <div key={key} className={`flex flex-col lg:grow items-center gap-0 sm:gap-12 ${features.imagePosition === "right" ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
              {/*Code/Image Section */}
              <div className="flex-1 w-full">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl sm:rounded-2xl transition-all duration-500" />

                  <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 overflow-hidden group-hover:border group-hover:border-blue-600/50 transition-all duration-300">
                    {/* ide interface */}
                    <div className="bg-gray-950 rounded-lg sm:p-4 font-mono text-xs sm:text-sm">
                      <div className="flex items-center space-x-1 sm:space-x-2 mb-3 sm:mb-4">
                        <div className="flex items-center space-x-1 sm:space-x-2">
                          <div className="w-3 h-3 sm:w-3 sm:h-3 bg-red-500 rounded-full" />
                          <div className="w-3 h-3 sm:w-3 sm:h-3 bg-yellow-500 rounded-full" />
                          <div className="w-3 h-3 sm:w-3 sm:h-3 bg-green-500 rounded-full" />
                        </div>
                        <span className="text-gray-400 ml-2 sm:ml-4 text-xs sm:ext-sm">
                          {features.title}
                        </span>
                      </div>
                    </div>
                    <div>
                      <SyntaxHighlighter
                        language="javascript"
                        style={nightOwl}
                        customStyle={{
                          margin: 0,
                          background: "transparent",
                          borderRadius: "8px",
                          fontSize: "0.75rem",
                          lineHeight: "1.4",
                          height: "100%",
                          border: "1px solid #3c3c3c",
                        }}
                        wrapLines={true}
                      >
                        {features.codeSnippet}
                      </SyntaxHighlighter>
                    </div>
                  </div>
              </div>
              </div>
              {/* Text Section */}
              <div className="flex-2 w-full">
                 <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                  <h3 className="text-4xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-white">
                    {features.title}
                  </h3>
                  <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    {features.description}
                  </p>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
