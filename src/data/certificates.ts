export interface Certificate {
  id: string
  image: string
  webp: string
  alt: string
  nameKey: string
  provider: string
  url: string
  objectPosition?: string
}

export const certificates: Certificate[] = [
  {
    id: "ragAgentic",
    image: "/ibm-rag-agentic.png",
    webp: "/certificate-ibm.webp",
    alt: "IBM RAG and Agentic AI Professional Certificate",
    nameKey: "certificates.ragAgentic.name",
    provider: "IBM",
    url: "https://coursera.org/share/549d3ab75d0b24009fe5333d55513957",
    objectPosition: "top",
  },
  {
    id: "bigdata",
    image: "/Coursera Online Courses & Credentials From Clorado university.png",
    webp: "/certificate-bigdata.webp",
    alt: "Software Architecture for Big Data Certificate from University of Colorado Boulder",
    nameKey: "certificates.bigdata.name",
    provider: "University of Colorado Boulder",
    url: "https://coursera.org/share/c14e18a8670c922522adee53c5de04a9",
    objectPosition: "top",
  },
  {
    id: "cloudSolutionArchitect",
    image: "/awsCloudSolution.png",
    webp: "/certificate-aws.webp",
    alt: "AWS Cloud Solution Architect Certificate from Amazon Web Services",
    nameKey: "certificates.cloudSolutionArchitect.name",
    provider: "Amazon Web Services",
    url: "https://coursera.org/share/6ee42fe46c796370f58e3d56c8ac20d8",
    objectPosition: "top",
  },
]
