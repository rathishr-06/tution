import { useState } from 'react';
import { 
  User, 
  CreditCard, 
  Bell, 
  Shield, 
  Building2,
  ChevronRight,
  Mail,
  Lock,
  Globe,
  Smartphone
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

export function Settings() {
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'billing', label: 'Centre Billing', icon: Building2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'plans', label: 'Billing & Plans', icon: CreditCard },
  ];

  return (
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-64 space-y-1">
        {sections.map((section) => (
          <Button
            key={section.id}
            variant={activeSection === section.id ? "secondary" : "ghost"}
            className={cn(
              "w-full justify-start gap-3 h-11",
              activeSection === section.id ? "bg-secondary" : "text-muted-foreground"
            )}
            onClick={() => setActiveSection(section.id)}
          >
            <section.icon className="h-5 w-5" />
            <span className="font-medium">{section.label}</span>
          </Button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1">
        {activeSection === 'profile' && (
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>My Profile</CardTitle>
              <CardDescription>Update your personal information and profile settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold border-4 border-background shadow-sm">
                  AD
                </div>
                <div className="space-y-2">
                  <Button size="sm">Change Avatar</Button>
                  <Button variant="outline" size="sm">Remove</Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <Input defaultValue="Admin User" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input defaultValue="admin@eduportal.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input defaultValue="+1 234 567 890" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Role</label>
                  <Input defaultValue="Administrator" disabled />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-6">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        )}

        {activeSection === 'billing' && (
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Centre Billing</CardTitle>
              <CardDescription>Manage your tuition centre's business information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Centre Name</label>
                  <Input defaultValue="Bright Minds Tuition Centre" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tax ID / GSTIN</label>
                  <Input defaultValue="22AAAAA0000A1Z5" />
                </div>
                <div className="col-span-1 md:col-span-2 space-y-2">
                  <label className="text-sm font-medium">Address</label>
                  <Input defaultValue="123 Education Street, Knowledge Park, NY 10001" />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Payment Methods</h4>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-12 bg-muted rounded flex items-center justify-center">
                      <CreditCard className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Visa ending in 4242</p>
                      <p className="text-xs text-muted-foreground">Expires 12/26</p>
                    </div>
                  </div>
                  <Badge>Default</Badge>
                </div>
                <Button variant="outline" size="sm">Add Payment Method</Button>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-6">
              <Button>Save Billing Info</Button>
            </CardFooter>
          </Card>
        )}

        {activeSection === 'plans' && (
          <div className="space-y-6">
            <Card className="border-none shadow-sm bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle>Current Plan: Professional</CardTitle>
                <CardDescription className="text-primary-foreground/70">Your plan renews on May 15, 2024</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">₹3,999/month</div>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex items-center gap-2">✓ Up to 500 Students</li>
                  <li className="flex items-center gap-2">✓ Advanced Analytics</li>
                  <li className="flex items-center gap-2">✓ WhatsApp Integration</li>
                </ul>
              </CardContent>
              <CardFooter className="border-t border-primary-foreground/20 pt-6">
                <Button variant="secondary">Upgrade Plan</Button>
              </CardFooter>
            </Card>
            
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { date: 'Mar 15, 2024', amount: '₹3,999.00', status: 'Paid' },
                    { date: 'Feb 15, 2024', amount: '₹3,999.00', status: 'Paid' },
                    { date: 'Jan 15, 2024', amount: '₹3,999.00', status: 'Paid' },
                  ].map((inv, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span>{inv.date}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-medium">{inv.amount}</span>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">{inv.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

import { FileText } from 'lucide-react';
