import { 
  ArrowLeft, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Heart,
  Shield,
  Bell,
  Globe,
  LogOut,
  ChevronRight,
  Edit,
  Droplet,
  AlertTriangle,
  Users,
  FileText,
  Home,
  Activity,
  Moon,
  Sun
} from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Switch } from "../ui/switch";
import { useTheme } from "../ThemeProvider";

interface PatientProfileProps {
  onNavigate: (screen: string) => void;
}

export function PatientProfile({ onNavigate }: PatientProfileProps) {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className="min-h-screen w-full bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FFB74D] to-[#F57C00] text-white px-6 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => onNavigate("patient-dashboard")}>
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl">My Profile</h1>
            <p className="text-white/80 mt-1">मेरी प्रोफ़ाइल</p>
          </div>
          <button className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
            <Edit className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Avatar */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <User className="w-10 h-10" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl mb-1">Amit Kumar</h2>
            <p className="text-white/80 text-sm">Patient ID: PT-2024-001</p>
            <Badge className="mt-2 bg-white/20 hover:bg-white/30 text-white border-0">
              Verified
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 py-6 space-y-4">
        {/* Personal Information */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Personal Information</h3>
              <button className="text-primary">
                <Edit className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Full Name</p>
                  <p>Amit Kumar</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Date of Birth</p>
                  <p>15 March 1990 (34 years)</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Mobile Number</p>
                  <p>+91 98765 43210</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p>Village Rampur, Block Sadar, District Patna, Bihar 800001</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medical Information */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Medical Information</h3>
              <button className="text-primary">
                <Edit className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-secondary/20 p-2 rounded-lg">
                  <Droplet className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Blood Group</p>
                  <p>O+ Positive</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-secondary/20 p-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Known Allergies</p>
                  <p>Penicillin, Peanuts</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-secondary/20 p-2 rounded-lg">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Chronic Conditions</p>
                  <p>Hypertension</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Emergency Contact</h3>
              <button className="text-primary">
                <Edit className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-accent/20 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Contact Name</p>
                  <p>Sunita Kumar (Wife)</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <div className="bg-accent/20 p-2 rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Contact Number</p>
                  <p>+91 98765 43211</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Government Schemes */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Government Schemes</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm">Ayushman Bharat</p>
                  <p className="text-xs text-muted-foreground">Card No: 1234 5678 9012</p>
                  <Badge className="mt-2 bg-primary text-white hover:bg-primary/90">
                    Active
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings */}
        <Card className="shadow-md">
          <CardContent className="p-4">
            <h3 className="text-lg mb-4">Settings</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {theme === "dark" ? (
                    <Moon className="w-5 h-5 text-primary" />
                  ) : (
                    <Sun className="w-5 h-5 text-primary" />
                  )}
                  <div>
                    <p>Dark Mode</p>
                    <p className="text-sm text-muted-foreground">
                      {theme === "dark" ? "Enabled" : "Disabled"}
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={theme === "dark"} 
                  onCheckedChange={toggleTheme}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-primary" />
                  <div>
                    <p>Notifications</p>
                    <p className="text-sm text-muted-foreground">सूचनाएं</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-primary" />
                  <div>
                    <p>Health Reminders</p>
                    <p className="text-sm text-muted-foreground">स्वास्थ्य अनुस्मारक</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <Separator />

              <button className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <p>Language</p>
                    <p className="text-sm text-muted-foreground">English / हिंदी</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <Button
          onClick={() => onNavigate("role-login")}
          className="w-full h-14 bg-card hover:bg-muted text-destructive border-2 border-destructive rounded-xl"
          variant="outline"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout / लॉग आउट
        </Button>

        {/* App Version */}
        <div className="text-center text-sm text-muted-foreground py-4">
          <p>SwasthSeva v1.0.0</p>
          <p>SIH 2025 Edition</p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-20">
        <div className="max-w-md mx-auto flex items-center justify-around py-3">
          <button 
            onClick={() => onNavigate("patient-dashboard")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button 
            onClick={() => onNavigate("health-records")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <FileText className="w-6 h-6" />
            <span className="text-xs">Records</span>
          </button>
          <button 
            onClick={() => onNavigate("health-track")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Activity className="w-6 h-6" />
            <span className="text-xs">Track</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
