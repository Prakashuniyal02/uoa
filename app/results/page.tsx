'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, AlertCircle, CheckCircle, Download } from 'lucide-react'
import { useState } from 'react'

export default function Results() {
  const [searchType, setSearchType] = useState<'roll' | 'name'>('roll')
  const [searchValue, setSearchValue] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [resultData, setResultData] = useState<any>(null)

  const handleSearch = () => {
    if (searchValue.trim()) {
      // Mock result data
      setResultData({
        name: 'Ajay Kumar Singh',
        rollNo: 'CS2024001',
        program: 'B.Tech Computer Science',
        semester: '3rd Semester',
        examDate: 'March 2024',
        cgpa: 8.45,
        subjects: [
          { name: 'Data Structures', marks: 92, credits: 4, grade: 'A+' },
          { name: 'Web Development', marks: 88, credits: 4, grade: 'A' },
          { name: 'Database Management', marks: 85, credits: 4, grade: 'A' },
          { name: 'Operating Systems', marks: 90, credits: 3, grade: 'A+' },
          { name: 'Software Engineering', marks: 87, credits: 4, grade: 'A' }
        ],
        totalMarks: 442,
        maxMarks: 500,
        percentage: 88.4,
        remarks: 'Excellent Performance'
      })
      setShowResult(true)
    }
  }

  const handleClear = () => {
    setSearchValue('')
    setShowResult(false)
    setResultData(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary to-primary/80 text-primary-foreground py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Academic Results</h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl">
              Search and download your exam results and academic performance records
            </p>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-16 px-4 bg-secondary">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border shadow-lg">
              <CardContent className="p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Search Your Results</h2>

                <div className="space-y-6">
                  {/* Search Type Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">Search By:</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="searchType"
                          value="roll"
                          checked={searchType === 'roll'}
                          onChange={(e) => setSearchType(e.target.value as 'roll')}
                          className="w-4 h-4"
                        />
                        <span className="text-foreground">Roll Number</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="searchType"
                          value="name"
                          checked={searchType === 'name'}
                          onChange={(e) => setSearchType(e.target.value as 'name')}
                          className="w-4 h-4"
                        />
                        <span className="text-foreground">Student Name</span>
                      </label>
                    </div>
                  </div>

                  {/* Search Input */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">
                      {searchType === 'roll' ? 'Enter Roll Number' : 'Enter Student Name'}
                    </label>
                    <div className="flex gap-3">
                      <Input
                        type="text"
                        placeholder={searchType === 'roll' ? 'e.g., CS2024001' : 'e.g., Ajay Kumar Singh'}
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        className="bg-white flex-1"
                      />
                      <Button
                        onClick={handleSearch}
                        className="bg-primary hover:bg-primary/90 text-white gap-2"
                      >
                        <Search size={18} />
                        Search
                      </Button>
                      {showResult && (
                        <Button
                          onClick={handleClear}
                          variant="outline"
                          className="border-muted text-foreground"
                        >
                          Clear
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex gap-3 p-4 bg-accent/10 border border-accent/20 rounded-lg">
                    <AlertCircle size={20} className="text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground">
                      Use your 10-digit roll number or full name to search results. Results are updated within 24 hours of declaration.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Result Display */}
        {showResult && resultData && (
          <section className="py-16 px-4 bg-background">
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <Card className="border-border shadow-lg mb-6 bg-gradient-to-r from-primary/5 to-accent/5">
                <CardContent className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="font-serif text-3xl font-bold text-foreground mb-2">
                        {resultData.name}
                      </h3>
                      <p className="text-muted-foreground">Roll No: {resultData.rollNo}</p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                      <CheckCircle size={20} />
                      <span className="font-semibold">Result Declared</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-muted-foreground text-sm">Program</p>
                      <p className="font-semibold text-foreground">{resultData.program}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Semester</p>
                      <p className="font-semibold text-foreground">{resultData.semester}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Exam Date</p>
                      <p className="font-semibold text-foreground">{resultData.examDate}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">CGPA</p>
                      <p className="font-serif font-bold text-primary text-2xl">{resultData.cgpa}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Overall Performance */}
              <Card className="border-border shadow-lg mb-6">
                <CardContent className="p-8">
                  <h4 className="font-serif font-bold text-lg text-foreground mb-4">Overall Performance</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-primary/5 rounded-lg">
                      <p className="text-muted-foreground text-sm mb-2">Total Marks</p>
                      <p className="font-serif text-3xl font-bold text-primary">{resultData.totalMarks}</p>
                      <p className="text-muted-foreground text-xs mt-1">out of {resultData.maxMarks}</p>
                    </div>
                    <div className="text-center p-4 bg-accent/5 rounded-lg">
                      <p className="text-muted-foreground text-sm mb-2">Percentage</p>
                      <p className="font-serif text-3xl font-bold text-accent">{resultData.percentage}%</p>
                    </div>
                    <div className="text-center p-4 bg-green-100/50 rounded-lg">
                      <p className="text-muted-foreground text-sm mb-2">Remarks</p>
                      <p className="font-semibold text-green-700">{resultData.remarks}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Subject Details */}
              <Card className="border-border shadow-lg mb-6">
                <CardContent className="p-8">
                  <h4 className="font-serif font-bold text-lg text-foreground mb-6">Subject Details</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Subject</th>
                          <th className="text-center py-3 px-4 font-semibold text-foreground">Marks</th>
                          <th className="text-center py-3 px-4 font-semibold text-foreground">Grade</th>
                          <th className="text-center py-3 px-4 font-semibold text-foreground">Credits</th>
                        </tr>
                      </thead>
                      <tbody>
                        {resultData.subjects.map((subject: any, i: number) => (
                          <tr key={i} className="border-b border-border hover:bg-muted/50 transition-colors">
                            <td className="py-3 px-4 text-foreground">{subject.name}</td>
                            <td className="text-center py-3 px-4 font-semibold text-foreground">{subject.marks}</td>
                            <td className="text-center py-3 px-4">
                              <Badge className="bg-primary text-white">{subject.grade}</Badge>
                            </td>
                            <td className="text-center py-3 px-4 text-foreground">{subject.credits}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Download & Print */}
              <div className="flex gap-4 justify-center">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                  <Download size={18} />
                  Download Result PDF
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Print Result
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Important Information */}
        <section className="py-16 px-4 bg-secondary">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Important Information</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-border">
                <CardContent className="p-6">
                  <h4 className="font-serif font-bold text-lg text-foreground mb-4">Grading Scale</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between">
                      <span className="text-foreground">A+ (Excellent)</span>
                      <span className="font-semibold">90-100</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-foreground">A (Very Good)</span>
                      <span className="font-semibold">80-89</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-foreground">B+ (Good)</span>
                      <span className="font-semibold">70-79</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-foreground">B (Satisfactory)</span>
                      <span className="font-semibold">60-69</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-foreground">C (Pass)</span>
                      <span className="font-semibold">50-59</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h4 className="font-serif font-bold text-lg text-foreground mb-4">FAQs</h4>
                  <ul className="space-y-3 text-sm">
                    <li>
                      <p className="font-semibold text-foreground mb-1">When are results declared?</p>
                      <p className="text-muted-foreground">Results are typically declared within 30 days of exam completion.</p>
                    </li>
                    <li>
                      <p className="font-semibold text-foreground mb-1">How do I appeal against my result?</p>
                      <p className="text-muted-foreground">Contact the Academic Office within 7 days of result declaration.</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
