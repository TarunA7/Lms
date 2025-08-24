import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BarChart3, TrendingUp, Database } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Lead Management System
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Efficiently manage your sales leads with powerful filtering, pagination, and CRUD operations. 
            Built with modern web technologies for professional sales teams.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/auth">Get Started</Link>
            </Button>
            <Button variant="outline" asChild size="lg">
              <Link to="/auth">Sign In</Link>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="text-center">
              <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
              <CardTitle>Lead Management</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Create, update, delete, and manage all your leads in one centralized location.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Database className="h-12 w-12 mx-auto mb-4 text-primary" />
              <CardTitle>Advanced Filtering</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Server-side filtering by status, source, score, value, dates, and more with AND logic.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 text-primary" />
              <CardTitle>Smart Pagination</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Server-side pagination with configurable page sizes for handling large datasets efficiently.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 text-primary" />
              <CardTitle>Lead Scoring</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Track lead quality with scoring (0-100), qualification status, and potential values.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <Card className="max-w-4xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Features Overview</CardTitle>
            <CardDescription>Everything you need to manage leads professionally</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-4">Lead Information</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Personal details (name, email, phone)</li>
                <li>• Company and location information</li>
                <li>• Lead source tracking (website, ads, referrals)</li>
                <li>• Status management (new, contacted, qualified, etc.)</li>
                <li>• Lead scoring and value estimation</li>
                <li>• Last activity tracking</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">System Features</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Secure authentication with JWT</li>
                <li>• Full CRUD operations with proper HTTP codes</li>
                <li>• Server-side pagination and filtering</li>
                <li>• Real-time UI updates</li>
                <li>• Responsive design for all devices</li>
                <li>• Production-ready deployment</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
