import portfolioproject from "../assets/portfolioproject.png"
import blogappproject from "../assets/blogappproject.png"
import dashproject from "../assets/dashproject.png"

// Listed in the order they are displayed (newest first).
export const projects = [
  {
    id: 3,
    title: "DASH 2020 Event Website",
    about:
      "The event website for DASH 2020 - a yearly hosted design hackathon. The website was built by me and two other persons using Webflow. ",
    learned:
      "I learned alot about using Webflow and CSS. I also learned some things about Zapier and SEO stuff. ",
    image: dashproject,
    github: "",
    link: "https://2020.dash.design/",
  },
  {
    id: 2,
    title: "Portfolio Website",
    about:
      "I made this page using React. The UI is made by mixture of bootstrap and own customization. ",
    learned:
      "I learned mostly different things about CSS. Also publishing the app to github pages. ",
    image: portfolioproject,
    github: "https://github.com/pyrysepp/portfolio/tree/master",
    link: "https://pyrysepp.github.io/portfolio/",
  },
  {
    id: 1,
    title: "Blog App",
    about:
      "Blog app made on the fullstack 2020 course, the app has a register/login system and allows saving, deleting, liking and commentig blogs. Also, there are admin views for seeing all users and their posted blogs. Frontend of the app is made with react, backend is Express + MongoDB. ",
    learned:
      "I learned about fullstack development using React, Redux, Express, MongoDB - the whole MERN stack. I also learned about testing the whole app using cypress and jest. ",
    image: blogappproject,
    github:
      "https://github.com/pyrysepp/fullstack2020/tree/master/part7/bloglist-front-redux",
    link: "",
  },
]
