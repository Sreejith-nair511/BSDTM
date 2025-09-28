"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Brain,
  Map,
  Satellite,
  Radar,
  Target,
  Users,
  CheckCircle,
  Globe,
  Building,
  ShieldCheck,
  AlertTriangle,
  Activity,
  MapPin,
  Camera,
  Zap,
  Navigation,
} from "lucide-react"

interface IntrusionEvent {
  id: string
  x: number
  y: number
  severity: "high" | "medium" | "low"
  timestamp: Date
}

interface PatrolUnit {
  id: string
  name: string
  x: number
  y: number
  status: "active" | "standby" | "responding"
}

interface SensorAlert {
  id: string
  type: "seismic" | "radar" | "thermal"
  message: string
  timestamp: Date
  severity: "high" | "medium" | "low"
}

export default function Home() {
  const [intrusions, setIntrusions] = useState<IntrusionEvent[]>([])
  const [patrols, setPatrols] = useState<PatrolUnit[]>([
    { id: "alpha", name: "Unit Alpha", x: 20, y: 30, status: "active" },
    { id: "beta", name: "Unit Beta", x: 60, y: 70, status: "standby" },
    { id: "gamma", name: "Unit Gamma", x: 80, y: 40, status: "responding" },
  ])
  const [sensorAlerts, setSensorAlerts] = useState<SensorAlert[]>([])
  const [aiPredictions, setAiPredictions] = useState<string[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate random intrusion events
      if (Math.random() > 0.7) {
        const newIntrusion: IntrusionEvent = {
          id: Date.now().toString(),
          x: Math.random() * 100,
          y: Math.random() * 100,
          severity: Math.random() > 0.7 ? "high" : Math.random() > 0.4 ? "medium" : "low",
          timestamp: new Date(),
        }
        setIntrusions((prev) => [...prev.slice(-4), newIntrusion])
      }

      // Generate sensor alerts
      if (Math.random() > 0.8) {
        const alertTypes = ["seismic", "radar", "thermal"] as const
        const messages = [
          "Unusual seismic activity detected in Sector 3",
          "Radar signature identified near river crossing",
          "Thermal anomaly detected in mountain pass",
          "Movement pattern inconsistent with wildlife",
          "Unidentified object detected crossing fence line",
        ]
        const newAlert: SensorAlert = {
          id: Date.now().toString(),
          type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
          message: messages[Math.floor(Math.random() * messages.length)],
          timestamp: new Date(),
          severity: Math.random() > 0.6 ? "high" : "medium",
        }
        setSensorAlerts((prev) => [...prev.slice(-5), newAlert])
      }

      // Generate AI predictions
      if (Math.random() > 0.85) {
        const predictions = [
          "High-risk infiltration predicted near river zone within next 15 minutes",
          "Intrusion detected at Sector 2 - deploying response team",
          "Pattern analysis suggests coordinated movement in northern sector",
          "Weather conditions favorable for infiltration attempts",
          "Recommended patrol route adjustment for optimal coverage",
        ]
        const newPrediction = predictions[Math.floor(Math.random() * predictions.length)]
        setAiPredictions((prev) => [...prev.slice(-3), newPrediction])
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b tricolour-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">Trinetra AI</span>
            <Badge variant="secondary" className="ml-2 bg-accent/20 text-accent">
              LIVE DASHBOARD
            </Badge>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-muted-foreground">System Online</span>
            </div>
            <div className="text-sm text-muted-foreground">{new Date().toLocaleTimeString()}</div>
          </div>
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            Emergency Alert
          </Button>
        </div>
      </nav>

      <section className="pt-20 min-h-screen">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              <span className="text-primary">Border Security</span> Command Dashboard
            </h1>
            <p className="text-lg text-muted-foreground">
              Real-time monitoring of India's border sectors with AI-powered threat detection
            </p>
          </div>

          {/* Interactive Map Section */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <Card className="bg-card border-border h-96">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Map className="h-5 w-5 text-primary" />
                    Live Border Map - Sector 7 (Rajasthan)
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative h-full">
                  {/* Mock 3D Map Background */}
                  <div className="absolute inset-4 bg-gradient-to-br from-muted/20 to-muted/40 rounded-lg overflow-hidden">
                    {/* Terrain Features */}
                    <div className="absolute top-4 left-4 w-16 h-12 bg-muted rounded opacity-60"></div>
                    <div className="absolute top-8 right-8 w-20 h-8 bg-muted rounded opacity-40"></div>
                    <div className="absolute bottom-6 left-12 w-24 h-6 bg-primary/20 rounded"></div>

                    {/* Border Fence Line */}
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-primary/60 transform -translate-y-1/2"></div>

                    {/* Patrol Units */}
                    {patrols.map((patrol) => (
                      <div
                        key={patrol.id}
                        className={`absolute w-3 h-3 rounded-full move-patrol ${
                          patrol.status === "active"
                            ? "bg-primary"
                            : patrol.status === "responding"
                              ? "bg-accent"
                              : "bg-muted-foreground"
                        }`}
                        style={{ left: `${patrol.x}%`, top: `${patrol.y}%` }}
                        title={`${patrol.name} - ${patrol.status}`}
                      />
                    ))}

                    {/* Intrusion Events */}
                    {intrusions.map((intrusion) => (
                      <div
                        key={intrusion.id}
                        className={`absolute w-4 h-4 rounded-full pulse-intrusion ${
                          intrusion.severity === "high"
                            ? "bg-red-500"
                            : intrusion.severity === "medium"
                              ? "bg-yellow-500"
                              : "bg-orange-500"
                        }`}
                        style={{ left: `${intrusion.x}%`, top: `${intrusion.y}%` }}
                      />
                    ))}

                    {/* Predicted Hotspots */}
                    <div className="absolute top-1/4 right-1/4 w-16 h-16 heatmap-high rounded-full"></div>
                    <div className="absolute bottom-1/3 left-1/3 w-12 h-12 heatmap-medium rounded-full"></div>
                  </div>

                  {/* Map Legend */}
                  <div className="absolute bottom-4 right-4 bg-card/90 p-3 rounded border border-border">
                    <div className="text-xs space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span>Active Patrol</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span>High Alert</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span>Medium Alert</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Predictions Panel */}
            <div>
              <Card className="bg-card border-border h-96">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-accent" />
                    AI Threat Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {aiPredictions.map((prediction, index) => (
                    <div key={index} className="p-3 bg-accent/10 rounded border-l-2 border-accent">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                        <p className="text-sm">{prediction}</p>
                      </div>
                    </div>
                  ))}

                  {/* Risk Assessment */}
                  <div className="mt-6 p-4 bg-primary/10 rounded">
                    <h4 className="font-semibold text-primary mb-2">Current Risk Level</h4>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div className="bg-accent h-2 rounded-full w-3/4"></div>
                      </div>
                      <span className="text-sm font-medium text-accent">HIGH</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Data Feeds Section */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Sensor Logs */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Radar className="h-5 w-5 text-primary" />
                  Sensor Feeds
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-64 overflow-y-auto">
                {sensorAlerts.map((alert) => (
                  <div key={alert.id} className="data-stream">
                    <div
                      className={`p-2 rounded text-xs ${
                        alert.severity === "high" ? "bg-red-500/20 text-red-400" : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Activity className="h-3 w-3" />
                        <span className="font-medium uppercase">{alert.type}</span>
                        <span className="text-xs opacity-70">{alert.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <p>{alert.message}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Drone Feed */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5 text-primary" />
                  Drone Surveillance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/20 rounded aspect-video flex items-center justify-center mb-4">
                  <div className="text-center">
                    <Camera className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Live Feed - Drone Alpha-7</p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full blink-alert"></div>
                      <span className="text-xs text-red-400">RECORDING</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span>Altitude:</span>
                    <span className="text-primary">1,200m</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Coverage:</span>
                    <span className="text-primary">5.2 km²</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span className="text-success">Operational</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Patrol Reports */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Patrol Reports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-2 bg-primary/10 rounded text-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-3 w-3 text-primary" />
                    <span className="font-medium">Unit Alpha</span>
                    <span className="text-xs opacity-70">15:42</span>
                  </div>
                  <p>Completed sector sweep. No anomalies detected.</p>
                </div>
                <div className="p-2 bg-accent/10 rounded text-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-3 w-3 text-accent" />
                    <span className="font-medium">Unit Gamma</span>
                    <span className="text-xs opacity-70">15:38</span>
                  </div>
                  <p>Investigating unusual movement in Sector 3.</p>
                </div>
                <div className="p-2 bg-muted/10 rounded text-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <span className="font-medium">Unit Beta</span>
                    <span className="text-xs opacity-70">15:35</span>
                  </div>
                  <p>Standby position maintained at checkpoint 7.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Decision Support Section */}
          <Card className="bg-card border-border mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-accent" />
                Decision Support System
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">Recommended Actions</h4>
                  <div className="space-y-2">
                    <div className="p-3 bg-accent/10 rounded border-l-2 border-accent">
                      <div className="flex items-center gap-2">
                        <Navigation className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium">Redirect Unit Beta to Sector 3</span>
                      </div>
                    </div>
                    <div className="p-3 bg-primary/10 rounded border-l-2 border-primary">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Increase drone surveillance frequency</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">Risk Priority</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-red-500/10 rounded">
                      <span className="text-sm">Sector 3</span>
                      <Badge variant="destructive" className="bg-red-500/20 text-red-400">
                        HIGH
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-yellow-500/10 rounded">
                      <span className="text-sm">River Crossing</span>
                      <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400">
                        MEDIUM
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-green-500/10 rounded">
                      <span className="text-sm">Checkpoint 7</span>
                      <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                        LOW
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-primary">Communication Status</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span className="text-sm">Secure Channel Active</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span className="text-sm">Satellite Link Stable</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      <span className="text-sm">Emergency Protocol Ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-balance">
              Project <span className="text-primary">Objectives</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-card border-border hover:border-primary/50 transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="bg-primary/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Map className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Build Digital Twin</h3>
                <p className="text-sm text-muted-foreground">
                  Create comprehensive 3D representation of border terrain and infrastructure
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="bg-primary/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Satellite className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Integrate Multi-Source Data</h3>
                <p className="text-sm text-muted-foreground">
                  Unify satellite, sensor, and patrol data into single intelligence platform
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-accent/50 transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="bg-accent/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Brain className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">AI for Prediction</h3>
                <p className="text-sm text-muted-foreground">
                  Implement machine learning for threat detection and predictive analytics
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-accent/50 transition-all hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="bg-accent/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Decision Support System</h3>
                <p className="text-sm text-muted-foreground">
                  Provide intelligent recommendations for tactical and strategic decisions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-balance">
              Expected <span className="text-accent">Outcomes</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-2 rounded-full mt-1">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Prototype Simulation Built</h3>
                  <p className="text-muted-foreground">
                    Functional prototype demonstrating 3D visualization, real-time data integration, and AI capabilities
                    for border security scenarios
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-2 rounded-full mt-1">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Intrusion Detection Demo Working</h3>
                  <p className="text-muted-foreground">
                    Live demonstration of automated threat detection with real-time alerts and response coordination
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent/20 p-2 rounded-full mt-1">
                  <CheckCircle className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Predictive Hotspots Highlighted</h3>
                  <p className="text-muted-foreground">
                    AI-powered prediction system identifying high-risk areas and optimal patrol deployment strategies
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-accent/20 p-2 rounded-full mt-1">
                  <CheckCircle className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Proof-of-Concept for India's Borders</h3>
                  <p className="text-muted-foreground">
                    Validated technology framework ready for full-scale deployment across India's border infrastructure
                    with measurable security improvements
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-balance">
              <span className="text-primary">SDG</span> Alignment
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              Trinetra AI contributes to multiple Sustainable Development Goals through innovative technology and
              security enhancement
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors tricolour-border">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/20 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Building className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">SDG 9: Industry & Innovation</h3>
                <p className="text-muted-foreground">
                  Building resilient infrastructure and fostering innovation through AI-powered border security
                  technology
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors tricolour-border">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/20 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Globe className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">SDG 11: Sustainable Cities</h3>
                <p className="text-muted-foreground">
                  Making border communities safer and more resilient through advanced monitoring and protection systems
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-accent/50 transition-colors tricolour-border">
              <CardContent className="p-8 text-center">
                <div className="bg-accent/20 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <ShieldCheck className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-4">SDG 16: Peace & Justice</h3>
                <p className="text-muted-foreground">
                  Promoting peaceful and inclusive societies through enhanced security and effective governance
                  institutions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="py-12 bg-card border-t tricolour-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">Trinetra AI – Border Security Digital Twin</span>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-muted-foreground mb-2">
                <span className="text-primary font-semibold">Built for National Hackathon</span>
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                SDG Alignment: <span className="text-accent">SDG 9, 11, 16</span>
              </p>
              <p className="text-sm text-muted-foreground">
                Team Contact: <span className="text-primary">team@trinetra-ai.dev</span>
              </p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Trinetra AI Team. Built for India's border security innovation.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
