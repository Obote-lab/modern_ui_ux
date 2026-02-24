import Kevin from "../assets/testimonials/image1.png"
import Celvin from "../assets/testimonials/image2.png";
import Spencer from "../assets/testimonials/image3.png";
import Siprina from "../assets/testimonials/image4.png";

const testimonials = [
  {
    name: "Kevin Obote",
    role: "Senior Developer",
    image: Kevin ,
    content:
      "A container for collections. This is the same as a database in  SQL andusually each project will have its own database full of different collections.",
  },
  {
    name: "Celvin Atieno",
    role: "Data Engineer",
    image: Celvin ,
    content:
      "A grouping of documents inside of a database. This is the same as a table in SQL and usually each type of data (users, posts, products) will have its own collection.",
  },
  {
    name: "Spencer Gathoni",
    role: "Backend Developer",
    image: Spencer ,
    content:
      "A record inside of a collection. This is the same as a row in SQL and usually there will be one document per object in the collection. A document is also essentially just a JSON object.",
  },
  {
    name: "Sipprina Awiti",
    role: "UI/UX Designer",
    image: Siprina,
    content:
      "A key value pair within a document. This is the same as a column in SQL.Each document will have some number of fields that contain information such as name, address, hobbies, etc. An important difference between SQL and MongoDB is that a field can contain values such as JSON objects, and arrays instead of just strings, number, booleans.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl max-auto">
        <div className="flex flex-col lg:flex-row  items-start gap-8 sm:gap-12 lg:gap-16">
          {/* Letf side - Header */}
          <div className="lg:w-1/2 w-full text-center lg:text-left">
            <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              What Developers are saying about us
            </h2>
            <p className="text-base text-gray-400 sm:text-lg max-w-2xl mx-auto">
              Everyrhing you need to build, test and deploy applications with
              AI-powerd development tools
            </p>
          </div>
          {/*Right side -testimonials  */}
          <div className="lg:w-1/2 w-full">
            <div className="space-y-6 sm:space-y-8">
              {testimonials.map((testimonial, key) => (
                <div
                  key={key}
                  className="bg-slate-900/50 p-4 sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl"
                >
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="shrink-0">
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                        "
                      </div>
                    </div>
                  </div>
                  <div className="grow">
                    <p className="text-white text-base sm:text-lg leading-relaxed mb-3 sm:mb-4">
                      {testimonial.content}
                    </p>
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-white text-sm sm:text-base">
                          {testimonial.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-400">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials
