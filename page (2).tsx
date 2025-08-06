import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-green-50 to-blue-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-green-700">
                About Us
              </h1>
              <p className="max-w-[600px] text-gray-600 md:text-xl">
                We're on a mission to make irrigation smarter, more efficient, and better for the environment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-green-700">
                  Our Story
                </h2>
                <p className="text-gray-600">
                  Founded in 2018, Smart Sprinkler Solutions began with a simple mission: to help homeowners and businesses save water while maintaining beautiful landscapes. Our founder, with over 15 years of experience in irrigation systems, recognized the potential of smart controllers to revolutionize how we water our lawns and gardens.
                </p>
                <p className="text-gray-600">
                  What started as a small operation has grown into a trusted service provider in the community. We've helped hundreds of customers reduce their water usage by up to 50% while maintaining healthier, more vibrant landscapes.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-green-700">Our Mission</h3>
                <p className="text-gray-600">
                  <span className="font-bold">Saving water. Saving time.</span> We're committed to helping our customers conserve water through smart irrigation technology while saving them time and money in the process.
                </p>
              </div>
            </div>
            <div className="mx-auto lg:ml-auto">
              <Image
                src="/placeholder-yhprt.png"
                alt="Our team installing a smart irrigation controller"
                width={600}
                height={400}
                className="rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-green-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-green-700">
                Meet Our Team
              </h2>
              <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our certified professionals are dedicated to providing exceptional service
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-green-100 shadow-md">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                <div className="relative h-40 w-40 rounded-full overflow-hidden">
                  <Image
                    src="/professional-male-headshot.png"
                    alt="John Smith"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold">John Smith</h3>
                  <p className="text-green-600">Founder & Lead Technician</p>
                  <p className="text-gray-600 mt-2">
                    15+ years of experience in irrigation systems and smart home technology.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-green-100 shadow-md">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                <div className="relative h-40 w-40 rounded-full overflow-hidden">
                  <Image
                    src="/professional-headshot-female.png"
                    alt="Sarah Johnson"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Sarah Johnson</h3>
                  <p className="text-green-600">Installation Specialist</p>
                  <p className="text-gray-600 mt-2">
                    Expert in smart controller installation and programming for optimal water efficiency.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-green-100 shadow-md">
              <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                <div className="relative h-40 w-40 rounded-full overflow-hidden">
                  <Image
                    src="/diverse-male-headshot.png"
                    alt="Michael Rodriguez"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Michael Rodriguez</h3>
                  <p className="text-green-600">Technical Support</p>
                  <p className="text-gray-600 mt-2">
                    Specializes in troubleshooting and maintaining irrigation systems for optimal performance.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-green-700">
                Service Areas
              </h2>
              <p className="max-w-[900px] text-gray-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We proudly serve the following areas
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12">
            <div className="aspect-video overflow-hidden rounded-lg">
              <Image
                src="/city-map-service-area.png"
                alt="Service Area Map"
                width={800}
                height={400}
                className="object-cover"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border-green-100 shadow-md">
                <CardContent className="p-4 flex flex-col items-center text-center space-y-2">
                  <MapPin className="h-6 w-6 text-green-600" />
                  <h3 className="font-bold">North Region</h3>
                  <p className="text-sm text-gray-600">
                    Serving Northville, Westlake, and surrounding areas
                  </p>
                </CardContent>
              </Card>
              <Card className="border-green-100 shadow-md">
                <CardContent className="p-4 flex flex-col items-center text-center space-y-2">
                  <MapPin className="h-6 w-6 text-green-600" />
                  <h3 className="font-bold">Central Region</h3>
                  <p className="text-sm text-gray-600">
                    Serving Downtown, Midtown, and surrounding areas
                  </p>
                </CardContent>
              </Card>
              <Card className="border-green-100 shadow-md">
                <CardContent className="p-4 flex flex-col items-center text-center space-y-2">
                  <MapPin className="h-6 w-6 text-green-600" />
                  <h3 className="font-bold">South Region</h3>
                  <p className="text-sm text-gray-600">
                    Serving Southside, Eastwood, and surrounding areas
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-green-50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-green-700">
                  Contact Us
                </h2>
                <p className="text-gray-600">
                  Have questions or ready to get started? Reach out to us using any of the methods below.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <Phone className="mt-1 h-5 w-5 text-green-600" />
                  <div>
                    <h3 className="font-bold">Phone</h3>
                    <p className="text-gray-600">(555) 123-4567</p>
                    <p className="text-sm text-gray-500">Monday-Friday: 8am-6pm, Saturday: 9am-2pm</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="mt-1 h-5 w-5 text-green-600" />
                  <div>
                    <h3 className="font-bold">Email</h3>
                    <p className="text-gray-600">info@smartirrigationsolutions.com</p>
                    <p className="text-sm text-gray-500">We typically respond within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="mt-1 h-5 w-5 text-green-600" />
                  <div>
                    <h3 className="font-bold">Office</h3>
                    <p className="text-gray-600">123 Main Street, Suite 101</p>
                    <p className="text-gray-600">Anytown, ST 12345</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
                <Link href="/quote">
                  <Button className="bg-green-600 hover:bg-green-700">
                    Request a Quote <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/schedule">
                  <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                    Schedule Installation
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mx-auto lg:ml-auto">
              <Card className="border-green-100 shadow-md">
                <CardContent className="p-6">
                  <form className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">Name</label>
                        <input
                          id="name"
                          type="text"
                          placeholder="Your name"
                          className="w-full rounded-md border border-gray-300 p-2 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">Email</label>
                        <input
                          id="email"
                          type="email"
                          placeholder="Your email"
                          className="w-full rounded-md border border-gray-300 p-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                      <input
                        id="subject"
                        type="text"
                        placeholder="Subject"
                        className="w-full rounded-md border border-gray-300 p-2 text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">Message</label>
                      <textarea
                        id="message"
                        placeholder="Your message"
                        className="h-32 w-full rounded-md border border-gray-300 p-2 text-sm"
                      ></textarea>
                    </div>
                    <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
