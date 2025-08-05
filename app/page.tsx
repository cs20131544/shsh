"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChevronLeft,
  ChevronRight,
  User,
  Diamond,
  Facebook,
  Instagram,
  Bell,
  Gift,
  Headphones,
  Users,
  ImageIcon,
  Sparkles,
  X,
  RotateCcw,
  ZoomIn,
  Star,
  MessageSquareText,
} from "lucide-react"
import { useState, useEffect, Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Text3D, Center } from "@react-three/drei"

// Abstract Mannequin Body
function MannequinBody() {
  return (
    <group>
      {/* Torso */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.8, 2.5, 16]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.5, 16]} />
        <meshStandardMaterial color="#E0E0E0" roughness={0.8} metalness={0.1} />
      </mesh>
    </group>
  )
}

// 3D Clothing Components on Mannequin
function ShirtModel() {
  return (
    <group>
      <MannequinBody />
      {/* Shirt Body */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[1.8, 2.2, 0.4]} />
        <meshStandardMaterial color="#D4B5A0" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Left Sleeve */}
      <mesh position={[-1.1, 0.8, 0]}>
        <boxGeometry args={[0.8, 1.2, 0.4]} />
        <meshStandardMaterial color="#D4B5A0" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Right Sleeve */}
      <mesh position={[1.1, 0.8, 0]}>
        <boxGeometry args={[0.8, 1.2, 0.4]} />
        <meshStandardMaterial color="#D4B5A0" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Collar */}
      <mesh position={[0, 1.2, 0.2]}>
        <boxGeometry args={[1.2, 0.3, 0.1]} />
        <meshStandardMaterial color="#C4A590" roughness={0.6} metalness={0.1} />
      </mesh>
    </group>
  )
}

function PantsModel() {
  return (
    <group position={[0, -1.2, 0]}>
      {" "}
      {/* Adjust position to fit mannequin */}
      <MannequinBody />
      {/* Waist */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[1.8, 0.4, 0.3]} />
        <meshStandardMaterial color="#87CEEB" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Left Leg */}
      <mesh position={[-0.5, -0.5, 0]}>
        <boxGeometry args={[0.7, 2.5, 0.3]} />
        <meshStandardMaterial color="#87CEEB" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Right Leg */}
      <mesh position={[0.5, -0.5, 0]}>
        <boxGeometry args={[0.7, 2.5, 0.3]} />
        <meshStandardMaterial color="#87CEEB" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Belt */}
      <mesh position={[0, 1.4, 0.2]}>
        <boxGeometry args={[1.9, 0.1, 0.1]} />
        <meshStandardMaterial color="#8B4513" roughness={0.6} metalness={0.1} />
      </mesh>
    </group>
  )
}

function DressModel() {
  return (
    <group>
      <MannequinBody />
      {/* Dress Top */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[1.6, 1.5, 0.2]} />
        <meshStandardMaterial color="#DDA0DD" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Dress Skirt */}
      <mesh position={[0, -0.8, 0]}>
        <coneGeometry args={[1.8, 2.5, 8]} />
        <meshStandardMaterial color="#DDA0DD" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Sleeves */}
      <mesh position={[-1, 1, 0]}>
        <sphereGeometry args={[0.3, 8, 6]} />
        <meshStandardMaterial color="#DDA0DD" roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[1, 1, 0]}>
        <sphereGeometry args={[0.3, 8, 6]} />
        <meshStandardMaterial color="#DDA0DD" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Pattern dots */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[(Math.random() - 0.5) * 2, Math.random() * 2 - 1, 0.15]}>
          <sphereGeometry args={[0.05]} />
          <meshStandardMaterial color="#8B008B" roughness={0.6} metalness={0.1} />
        </mesh>
      ))}
    </group>
  )
}

// 3D Model Viewer Component
function Model3DViewer({ modelType }: { modelType: string }) {
  const renderModel = () => {
    switch (modelType) {
      case "shirt":
        return <ShirtModel />
      case "pants":
        return <PantsModel />
      case "dress":
        return <DressModel />
      default:
        return <ShirtModel />
    }
  }

  return (
    <group>
      {renderModel()}
      <Center top>
        <Text3D font="/fonts/Geist_Bold.json" size={0.3} height={0.05} position={[0, 3, 0]}>
          {modelType === "shirt" && "베이지 셔츠"}
          {modelType === "pants" && "라이트 블루 진"}
          {modelType === "dress" && "패턴 드레스"}
          <meshStandardMaterial color="#333" />
        </Text3D>
      </Center>
    </group>
  )
}

// Modal Component
function Modal3D({
  isOpen,
  onClose,
  modelType,
  title,
}: {
  isOpen: boolean
  onClose: () => void
  modelType: string
  title: string
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
          <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200">
            <X className="w-6 h-6 text-slate-600" />
          </button>
        </div>

        {/* 3D Viewer */}
        <div className="relative h-[500px] bg-gradient-to-br from-gray-50 to-gray-100">
          <Canvas
            camera={{ position: [0, 0, 8], fov: 50 }}
            style={{ background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)" }}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <pointLight position={[-10, -10, -5]} intensity={0.5} />

              <Model3DViewer modelType={modelType} />

              <Environment preset="studio" />
              <OrbitControls
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                minDistance={3}
                maxDistance={15}
                autoRotate={false}
                autoRotateSpeed={0.5}
              />
            </Suspense>
          </Canvas>

          {/* Controls Info */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <div className="text-xs text-slate-600 space-y-1">
              <div className="flex items-center space-x-2">
                <RotateCcw className="w-3 h-3" />
                <span>마우스 드래그: 회전</span>
              </div>
              <div className="flex items-center space-x-2">
                <ZoomIn className="w-3 h-3" />
                <span>휠: 확대/축소</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">3D 모델을 마우스로 회전하고 확대해보세요</div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={onClose} className="px-6 py-2 bg-transparent">
                닫기
              </Button>
              <Button className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2">상품 보기</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Component() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [activeTab, setActiveTab] = useState("notice")
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedModel, setSelectedModel] = useState({ type: "", title: "" })
  const [currentReviewSlide, setCurrentReviewSlide] = useState(0)

  const slides = [
    {
      id: 1,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/s1.jpg-O1uVtcTVmYPAglgZoSnXPoLmRQitg9.jpeg",
      alt: "Feminine mood blouse",
    },
    {
      id: 2,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/s2.jpg-Kwe9WigEjIytAB5WmfCKw1iyAiT89y.jpeg",
      alt: "Linen wide jump suit",
    },
    {
      id: 3,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/s3.jpg-1Jjadbl4PKnKvEr1X66UjQd4LosaRs.jpeg",
      alt: "Flower pattern blouse",
    },
  ]

  const galleryImages = [
    {
      id: 1,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g1.jpg-imypHZPJSzxDRrjyi3vwASvISfGrYy.jpeg",
      title: "베이지 셔츠 코디",
      date: "2024-01-15",
      modelType: "shirt",
    },
    {
      id: 2,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g2.jpg-OaQJFUgtcC27t1pxdngCUBe6ALfbtt.jpeg",
      title: "라이트 블루 진 스타일링",
      date: "2024-01-12",
      modelType: "pants",
    },
    {
      id: 3,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/g3.jpg-QNMz4DkOhWvA3OtgmTnESzvNb3gAbF.jpeg",
      title: "패턴 드레스 룩북",
      date: "2024-01-10",
      modelType: "dress",
    },
  ]

  const notices = [
    { title: "2019 하반기 갤 디자이너 채용 공고", date: "2019-10-19" },
    { title: "Just Shop 서비스 개편 이용 안내", date: "2019-09-10" },
    { title: "Just Shop 회원등급 서비스 안내", date: "2018-09-20" },
    { title: "무료반품/품질/배송지연 보상 서비스 안내", date: "2018-06-20" },
  ]

  const userReviews = [
    {
      id: 1,
      user: "김민준",
      rating: 5,
      review: "배송이 정말 빨랐고, 옷의 품질도 기대 이상입니다! 디자인도 너무 마음에 들어요.",
      date: "2024-07-28",
    },
    {
      id: 2,
      user: "이서연",
      rating: 4,
      review: "사진보다 실물이 더 예뻐요. 다만 사이즈가 조금 작게 나온 것 같아요. 한 치수 크게 시키는 걸 추천합니다.",
      date: "2024-07-27",
    },
    {
      id: 3,
      user: "박지훈",
      rating: 5,
      review: "재질이 부드럽고 착용감이 좋습니다. 데일리룩으로 딱이에요!",
      date: "2024-07-26",
    },
    {
      id: 4,
      user: "최유진",
      rating: 3,
      review: "색상이 화면과 조금 달라서 아쉬웠지만, 그래도 괜찮아요. 무난하게 입기 좋습니다.",
      date: "2024-07-25",
    },
    {
      id: 5,
      user: "정하윤",
      rating: 5,
      review: "가격 대비 퀄리티가 정말 좋아요. 다음에도 여기서 구매할 예정입니다!",
      date: "2024-07-24",
    },
    {
      id: 6,
      user: "강도윤",
      rating: 4,
      review: "디자인은 예쁜데, 생각보다 얇아서 가을에 입기 좋을 것 같아요. 여름엔 좀 더울 듯.",
      date: "2024-07-23",
    },
    {
      id: 7,
      user: "조아인",
      rating: 5,
      review: "인생템 찾았습니다! 핏도 예쁘고 어떤 옷에도 잘 어울려요. 강추합니다!",
      date: "2024-07-22",
    },
    {
      id: 8,
      user: "윤준서",
      rating: 4,
      review: "배송은 조금 느렸지만, 상품은 만족합니다. 다음엔 더 빠른 배송 부탁드려요.",
      date: "2024-07-21",
    },
    {
      id: 9,
      user: "한서준",
      rating: 5,
      review: "깔끔하고 세련된 디자인입니다. 오피스룩으로도 손색없어요.",
      date: "2024-07-20",
    },
    {
      id: 10,
      user: "신지우",
      rating: 4,
      review: "세탁 후에도 변형이 없어서 좋아요. 오래 입을 수 있을 것 같습니다.",
      date: "2024-07-19",
    },
  ]

  const reviewsPerSlide = 3
  const totalReviewSlides = Math.ceil(userReviews.length / reviewsPerSlide)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  useEffect(() => {
    const reviewTimer = setInterval(() => {
      setCurrentReviewSlide((prev) => (prev + 1) % totalReviewSlides)
    }, 7000) // Auto-slide reviews every 7 seconds
    return () => clearInterval(reviewTimer)
  }, [totalReviewSlides])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const nextReviewSlide = () => {
    setCurrentReviewSlide((prev) => (prev + 1) % totalReviewSlides)
  }

  const prevReviewSlide = () => {
    setCurrentReviewSlide((prev) => (prev - 1 + totalReviewSlides) % totalReviewSlides)
  }

  const handleGalleryClick = (item: (typeof galleryImages)[0]) => {
    setSelectedModel({ type: item.modelType, title: item.title })
    setModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              JUST쇼핑몰
            </div>
            <nav className="hidden md:flex items-center space-x-2">
              {["탑", "아우터", "팬츠", "악세사리"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="px-6 py-2.5 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors duration-200 font-medium"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Image Slider */}
      <div className="relative h-[450px] overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.alt}
                width={1400}
                height={450}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            </div>
          ))}
        </div>

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg backdrop-blur-sm transition-all duration-200"
        >
          <ChevronLeft className="w-5 h-5 text-slate-700" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg backdrop-blur-sm transition-all duration-200"
        >
          <ChevronRight className="w-5 h-5 text-slate-700" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                currentSlide === index ? "bg-white" : "bg-white/60 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Notice & Gallery Section */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm overflow-hidden hover:shadow-xl transition-shadow duration-200">
            <CardHeader className="p-0">
              <div className="flex bg-gray-800">
                <button
                  onClick={() => setActiveTab("notice")}
                  className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-200 ${
                    activeTab === "notice"
                      ? "bg-white text-gray-800 shadow-lg"
                      : "text-gray-300 hover:text-white hover:bg-gray-700"
                  }`}
                >
                  <Bell className="w-4 h-4 inline mr-2" />
                  공지사항
                </button>
                <button
                  onClick={() => setActiveTab("gallery")}
                  className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-200 ${
                    activeTab === "gallery"
                      ? "bg-white text-gray-800 shadow-lg"
                      : "text-gray-300 hover:text-white hover:bg-gray-700"
                  }`}
                >
                  <ImageIcon className="w-4 h-4 inline mr-2" />
                  갤러리
                </button>
              </div>
            </CardHeader>
            <CardContent className="p-0 relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gray-800"></div>
              {activeTab === "notice" && (
                <div className="divide-y divide-gray-100">
                  {notices.map((notice, index) => (
                    <div
                      key={index}
                      className="px-6 py-4 hover:bg-gray-50 transition-colors duration-200 cursor-pointer group"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-sm text-slate-700 group-hover:text-indigo-800 line-clamp-2 pr-3 leading-relaxed font-medium">
                          {notice.title}
                        </span>
                        <span className="text-xs text-slate-500 whitespace-nowrap bg-gray-100 px-3 py-1 rounded-full">
                          {notice.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === "gallery" && (
                <div className="p-6">
                  <div className="space-y-4">
                    {galleryImages.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleGalleryClick(item)}
                        className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-xl transition-colors duration-200 cursor-pointer group"
                      >
                        <div className="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-lg transition-shadow duration-200">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            width={60}
                            height={60}
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gray-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                            <span className="text-white text-xs font-semibold">3D 보기</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-slate-800 group-hover:text-indigo-800 transition-colors duration-200">
                            {item.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-1">{item.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Banner Zone */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm overflow-hidden hover:shadow-xl transition-shadow duration-200">
            <CardHeader className="bg-gray-800 text-white py-4">
              <CardTitle className="text-center font-semibold flex items-center justify-center">
                <Gift className="w-4 h-4 mr-2" />
                배너존
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gray-800"></div>
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Fashion items banner"
                  width={300}
                  height={200}
                  className="w-full rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-bold text-xl mb-1">하나 사면, 하나 더!</h3>
                  <p className="text-sm opacity-90 mb-1">코디 고민을 잠재우는</p>
                  <p className="text-sm opacity-90">알뜰 기획 아이템, 원 플러스 원!</p>
                </div>
                <Button className="bg-white/90 hover:bg-white text-slate-800 border-0 rounded-full px-6 py-2 font-semibold shadow-lg backdrop-blur-sm transition-colors duration-200">
                  바로가기 →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm overflow-hidden hover:shadow-xl transition-shadow duration-200">
            <CardHeader className="bg-gray-800 text-white py-4">
              <CardTitle className="text-center font-semibold flex items-center justify-center">
                <Users className="w-4 h-4 mr-2" />
                바로가기
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gray-800"></div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: User, label: "회원가입", colors: "from-gray-100 to-gray-200", iconColor: "text-gray-600" },
                  {
                    icon: Diamond,
                    label: "멤버십혜택",
                    colors: "from-gray-100 to-gray-200",
                    iconColor: "text-gray-600",
                  },
                  {
                    icon: Headphones,
                    label: "고객센터",
                    colors: "from-gray-100 to-gray-200",
                    iconColor: "text-gray-600",
                  },
                ].map((item, index) => (
                  <div key={index} className="text-center group cursor-pointer">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${item.colors} rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow duration-200`}
                    >
                      <item.icon className={`w-7 h-7 ${item.iconColor}`} />
                    </div>
                    <span className="text-sm font-medium text-slate-700 group-hover:text-gray-800 transition-colors duration-200">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Event Section */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm overflow-hidden hover:shadow-xl transition-shadow duration-200">
            <CardHeader className="bg-gray-800 text-white py-4">
              <CardTitle className="text-center font-semibold flex items-center justify-center">
                <Sparkles className="w-4 h-4 mr-2" />
                이벤트
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gray-800"></div>
              <div className="text-center">
                <div className="bg-gray-50 rounded-2xl p-6 mb-4 border border-purple-100 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-800 mb-3">신규회원 혜택</h3>
                  <div className="space-y-3 text-sm text-slate-600 mb-6">
                    {[
                      { color: "bg-gray-400", text: "회원가입 즉시 5,000원 적립금" },
                      { color: "bg-pink-400", text: "첫 구매 시 10% 할인" },
                      { color: "bg-violet-400", text: "무료배송 쿠폰 증정" },
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-center justify-center space-x-3">
                        <div className={`w-3 h-3 ${benefit.color} rounded-full`}></div>
                        <span>{benefit.text}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg transition-all duration-200">
                    지금 가입하기
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User Reviews Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-8 flex items-center justify-center">
            <MessageSquareText className="w-7 h-7 mr-3 text-slate-600" />
            고객 후기
          </h2>
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentReviewSlide * (100 / reviewsPerSlide)}%)` }}
            >
              {userReviews.map((review) => (
                <div
                  key={review.id}
                  className="w-full flex-shrink-0 px-3"
                  style={{ flexBasis: `${100 / reviewsPerSlide}%` }}
                >
                  <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow duration-200 h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <div className="font-semibold text-slate-800 mr-2">{review.user}</div>
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-slate-700 mb-4 leading-relaxed line-clamp-4">{review.review}</p>
                      <div className="text-xs text-slate-500 text-right">{review.date}</div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>

            {/* Review Slider Controls */}
            <button
              onClick={prevReviewSlide}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg backdrop-blur-sm transition-all duration-200 z-10"
            >
              <ChevronLeft className="w-5 h-5 text-slate-700" />
            </button>
            <button
              onClick={nextReviewSlide}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg backdrop-blur-sm transition-all duration-200 z-10"
            >
              <ChevronRight className="w-5 h-5 text-slate-700" />
            </button>

            {/* Review Slide Indicators */}
            <div className="absolute bottom-[-30px] left-1/2 transform -translate-x-1/2 flex space-x-2 mt-4">
              {Array.from({ length: totalReviewSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReviewSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    currentReviewSlide === index ? "bg-slate-700" : "bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-slate-800 to-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                JUST쇼핑몰
              </div>
              <div className="text-sm text-gray-300 space-y-2 leading-relaxed">
                <p>전화번호 : 1644-3662 &nbsp;&nbsp; 사업자등록번호 : 204-86-00983 &nbsp;&nbsp; 대표자 : 유은혜</p>
                <p>copyright(c) 2015 Just Shop. All rights reserved.</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <div className="w-12 h-12 bg-gray-700 hover:bg-gray-600 rounded-xl flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-lg">
                <Facebook className="w-6 h-6 text-white" />
              </div>
              <div className="w-12 h-12 bg-gray-700 hover:bg-gray-600 rounded-xl flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-lg">
                <Instagram className="w-6 h-6 text-white" />
              </div>
              <div className="w-12 h-12 bg-gray-700 hover:bg-gray-600 rounded-xl flex items-center justify-center transition-colors duration-200 cursor-pointer shadow-lg">
                <span className="text-white font-bold text-xs">blog</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* 3D Modal */}
      <Modal3D
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        modelType={selectedModel.type}
        title={selectedModel.title}
      />
    </div>
  )
}
