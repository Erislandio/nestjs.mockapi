import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Folder, Globe, LogOut, Terminal, Boxes, Trash2, Edit3, Play, Copy, Check } from "lucide-react";
import api from "@/lib/api";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  // Create Project State
  const [projectOpen, setProjectOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectPrefix, setProjectPrefix] = useState("");

  // Create Endpoint State
  const [endpointOpen, setEndpointOpen] = useState(false);
  const [endpointPath, setEndpointPath] = useState("");
  const [endpointMethod, setEndpointMethod] = useState("GET");
  const [isEndpointArray, setIsEndpointArray] = useState(false);
  const [endpointQuantity, setEndpointQuantity] = useState(10);

  // Schema Editor State
  const [schemaOpen, setSchemaOpen] = useState(false);
  const [editingEndpoint, setEditingEndpoint] = useState<any>(null);
  const [tempSchema, setTempSchema] = useState<any[]>([]);

  const { data: projects, isLoading: projectsLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data } = await api.get("/projects");
      return data;
    },
  });

  const { data: endpoints, isLoading: endpointsLoading } = useQuery({
    queryKey: ["endpoints", selectedProjectId],
    queryFn: async () => {
      if (!selectedProjectId) return [];
      const { data } = await api.get(`/endpoints?projectId=${selectedProjectId}`);
      return data;
    },
    enabled: !!selectedProjectId,
  });

  const createProject = useMutation({
    mutationFn: async () => {
      return api.post("/projects", { name: projectName, prefix: projectPrefix, description: "New Project" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      setProjectOpen(false);
      setProjectName("");
      setProjectPrefix("");
    },
  });

  const deleteProject = useMutation({
    mutationFn: async (id: string) => {
      return api.delete(`/projects/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      if (selectedProjectId) setSelectedProjectId(null);
    },
  });

  const createEndpoint = useMutation({
    mutationFn: async () => {
      return api.post("/endpoints", { 
        path: endpointPath, 
        method: endpointMethod, 
        projectId: selectedProjectId,
        schema: [],
        isArray: isEndpointArray,
        quantity: endpointQuantity
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["endpoints", selectedProjectId] });
      setEndpointOpen(false);
      setEndpointPath("");
      setIsEndpointArray(false);
      setEndpointQuantity(10);
    },
  });

  const deleteEndpoint = useMutation({
    mutationFn: async (id: string) => {
      return api.delete(`/endpoints/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["endpoints", selectedProjectId] });
    },
  });

  const updateSchema = useMutation({
    mutationFn: async () => {
      if (!editingEndpoint) return;
      return api.patch(`/endpoints/${editingEndpoint.id}`, {
        schema: tempSchema.map(s => ({
          name: s.name,
          type: s.type,
          fakerMethod: s.fakerMethod || s.fakeMethod || ""
        }))
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["endpoints", selectedProjectId] });
      setSchemaOpen(false);
    },
  });

  const handleLogout = async () => {
    await api.post("/auth/logout");
    navigate("/login");
  };

  const openSchemaEditor = (endpoint: any) => {
    setEditingEndpoint(endpoint);
    setTempSchema(endpoint.schemas || []);
    setSchemaOpen(true);
  };

  const addField = () => {
    setTempSchema([...tempSchema, { name: "", type: "Faker.js", fakerMethod: "person.fullName" }]);
  };

  const removeField = (index: number) => {
    setTempSchema(tempSchema.filter((_, i) => i !== index));
  };

  const updateField = (index: number, key: string, value: string) => {
    const newSchema = [...tempSchema];
    newSchema[index] = { ...newSchema[index], [key]: value };
    setTempSchema(newSchema);
  };

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyMockUrl = (endpoint: any) => {
    const project = projects?.find((p: any) => p.id === selectedProjectId);
    const url = `${window.location.origin}/api/mock/${project.id}${endpoint.path}`;
    navigator.clipboard.writeText(url);
    setCopiedId(endpoint.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Boxes className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              MockFlow
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground hover:text-destructive transition-colors">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        <div className="grid gap-8 md:grid-cols-[280px_1fr]">
          {/* Projects Sidebar */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Folder className="w-4 h-4" />
                Projects
              </h2>
              <Dialog open={projectOpen} onOpenChange={setProjectOpen}>
                <DialogTrigger asChild>
                  <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary">
                    <Plus className="w-4 h-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>New Project</DialogTitle>
                    <DialogDescription>Create a project to organize your mock endpoints.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label>Project Name</Label>
                      <Input placeholder="E.g. E-commerce API" value={projectName} onChange={e => setProjectName(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                      <Label>Prefix</Label>
                      <Input placeholder="e-comm" value={projectPrefix} onChange={e => setProjectPrefix(e.target.value)} />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={() => createProject.mutate()} disabled={createProject.isPending}>
                      {createProject.isPending ? "Creating..." : "Create Project"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            
            <div className="space-y-1">
              {projectsLoading ? (
                <div className="space-y-2 pt-2">
                  {[1,2,3].map(i => <div key={i} className="h-9 w-full bg-slate-200 animate-pulse rounded-md" />)}
                </div>
              ) : (
                projects?.map((project: any) => (
                  <div key={project.id} className="group relative">
                    <button
                      onClick={() => setSelectedProjectId(project.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all duration-200 flex items-center justify-between ${
                        selectedProjectId === project.id
                          ? "bg-white shadow-sm ring-1 ring-slate-200 text-primary font-semibold"
                          : "hover:bg-slate-200 text-slate-600 font-medium"
                      }`}
                    >
                      <span className="truncate">{project.name}</span>
                    </button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={(e) => { e.stopPropagation(); deleteProject.mutate(project.id); }}
                      className="absolute right-2 top-1.5 h-6 w-6 opacity-0 group-hover:opacity-100 text-destructive hover:bg-destructive/10 rounded-full"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="min-h-[600px]">
            {!selectedProjectId ? (
              <Card className="h-full flex flex-col items-center justify-center p-12 text-center border-dashed border-2 bg-transparent shadow-none">
                <div className="bg-white p-4 rounded-2xl shadow-sm mb-6 border border-slate-100">
                  <Globe className="w-10 h-10 text-primary opacity-40" />
                </div>
                <CardTitle className="text-xl">No Project Selected</CardTitle>
                <CardDescription className="max-w-xs mx-auto mt-2">
                  Select a project from the sidebar or create a new one to start building your APIs
                </CardDescription>
              </Card>
            ) : (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                      {projects?.find((p: any) => p.id === selectedProjectId)?.name}
                    </h1>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xs font-mono bg-slate-200 px-1.5 py-0.5 rounded text-slate-600 uppercase tracking-tighter">Prefix</span>
                      <p className="text-slate-500 font-medium italic">
                        {projects?.find((p: any) => p.id === selectedProjectId)?.prefix}
                      </p>
                    </div>
                  </div>
                  <Dialog open={endpointOpen} onOpenChange={setEndpointOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2 rounded-xl shadow-md px-6 bg-primary hover:bg-primary/90">
                        <Plus className="w-4 h-4" />
                        New Endpoint
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Endpoint</DialogTitle>
                        <DialogDescription>Define a new path for your mock API.</DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label>Path</Label>
                          <Input placeholder="/users" value={endpointPath} onChange={e => setEndpointPath(e.target.value)} />
                        </div>
                        <div className="grid gap-2">
                          <Label>Method</Label>
                          <Select value={endpointMethod} onValueChange={setEndpointMethod}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="GET">GET</SelectItem>
                              <SelectItem value="POST">POST</SelectItem>
                              <SelectItem value="PUT">PUT</SelectItem>
                              <SelectItem value="DELETE">DELETE</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-2">
                            <input 
                              type="checkbox" 
                              id="isArray" 
                              checked={isEndpointArray} 
                              onChange={e => setIsEndpointArray(e.target.checked)}
                              className="w-4 h-4 text-primary rounded border-slate-300"
                            />
                            <Label htmlFor="isArray" className="cursor-pointer">Is Array</Label>
                          </div>
                          {isEndpointArray && (
                            <div className="flex items-center gap-2">
                              <Label>Quantity</Label>
                              <Input 
                                type="number" 
                                className="w-20 h-8" 
                                value={endpointQuantity} 
                                onChange={e => setEndpointQuantity(Number(e.target.value))} 
                              />
                            </div>
                          )}
                        </div>
                      </div>
                      <DialogFooter>
                        <Button onClick={() => createEndpoint.mutate()} disabled={createEndpoint.isPending}>
                          {createEndpoint.isPending ? "Adding..." : "Add Endpoint"}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="grid gap-4">
                  {endpointsLoading ? (
                    <div className="space-y-4">
                      {[1,2,3].map(i => <div key={i} className="h-16 w-full bg-white border border-slate-100 rounded-2xl" />)}
                    </div>
                  ) : (
                    endpoints?.map((endpoint: any) => (
                      <Card key={endpoint.id} className="group hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-md rounded-2xl overflow-hidden border-slate-200">
                        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className={`px-3 py-1.5 rounded-lg text-xs font-bold ring-1 flex-shrink-0 ${
                              endpoint.method === 'GET' ? 'bg-blue-50 ring-blue-200 text-blue-600' :
                              endpoint.method === 'POST' ? 'bg-emerald-50 ring-emerald-200 text-emerald-600' :
                              'bg-amber-50 ring-amber-200 text-amber-600'
                            }`}>
                              {endpoint.method}
                            </div>
                            <div className="flex flex-col min-w-0">
                              <code className="text-base font-bold text-slate-800 tracking-tight truncate">{endpoint.path}</code>
                              <span className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Created at {new Date(endpoint.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 group-hover:translate-x-0 transition-transform">
                             <Button variant="outline" size="sm" onClick={() => copyMockUrl(endpoint)} className="rounded-lg gap-2 text-xs">
                               {copiedId === endpoint.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                               URL
                             </Button>
                             <Button variant="outline" size="sm" onClick={() => openSchemaEditor(endpoint)} className="rounded-lg gap-2 text-xs">
                               <Edit3 className="w-3.5 h-3.5" />
                               Schema
                             </Button>
                             <a 
                               href={`http://localhost:3000/mock/${selectedProjectId}${endpoint.path}`} 
                               target="_blank" 
                               rel="noreferrer"
                             >
                               <Button variant="ghost" size="sm" className="rounded-lg group-hover:text-primary transition-colors">
                                 <Play className="w-4 h-4" />
                               </Button>
                             </a>
                             <Button 
                               variant="ghost" 
                               size="sm" 
                               onClick={() => deleteEndpoint.mutate(endpoint.id)}
                               className="rounded-lg text-muted-foreground hover:text-white hover:bg-destructive transition-all"
                             >
                               <Trash2 className="w-4 h-4" />
                             </Button>
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                  {endpoints?.length === 0 && !endpointsLoading && (
                    <div className="text-center py-20 bg-white border border-dashed rounded-3xl border-slate-300">
                      <div className="mx-auto w-14 h-14 bg-slate-50 flex items-center justify-center rounded-2xl mb-4 border border-slate-200">
                        <Terminal className="w-6 h-6 text-slate-300" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900">No endpoints here</h3>
                      <p className="text-slate-500 mt-1 max-w-[200px] mx-auto text-sm font-medium">Create your first mock endpoint to start testing your frontend.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Schema Editor Dialog */}
      <Dialog open={schemaOpen} onOpenChange={setSchemaOpen}>
        <DialogContent className="max-w-2xl sm:rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Schema Editor</DialogTitle>
            <DialogDescription>Define the data structure for {editingEndpoint?.method} {editingEndpoint?.path}</DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-4 py-4">
            {tempSchema.map((field, index) => (
              <div key={index} className="flex flex-col sm:flex-row gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 animate-in zoom-in-95 duration-200">
                <div className="flex-1 space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Field Name</Label>
                  <Input 
                    value={field.name} 
                    onChange={(e) => updateField(index, "name", e.target.value)} 
                    placeholder="id, name, email..."
                    className="bg-white"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <Label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Type</Label>
                  <Select value={field.type} onValueChange={(val) => updateField(index, "type", val)}>
                    <SelectTrigger className="bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Object ID">Object ID</SelectItem>
                      <SelectItem value="Faker.js">Faker.js</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {field.type === "Faker.js" && (
                  <div className="flex-1 space-y-2">
                    <Label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Method</Label>
                    <Select 
                      value={field.fakerMethod || field.fakeMethod || ""} 
                      onValueChange={(val) => updateField(index, "fakerMethod", val)}
                    >
                      <SelectTrigger className="bg-white">
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <div className="px-2 py-1.5 text-xs font-bold text-slate-400">Person</div>
                        <SelectItem value="person.fullName">Full Name</SelectItem>
                        <SelectItem value="person.firstName">First Name</SelectItem>
                        <SelectItem value="person.lastName">Last Name</SelectItem>
                        <SelectItem value="person.jobTitle">Job Title</SelectItem>
                        
                        <div className="px-2 py-1.5 text-xs font-bold text-slate-400">Internet</div>
                        <SelectItem value="internet.email">Email</SelectItem>
                        <SelectItem value="internet.url">URL</SelectItem>
                        <SelectItem value="internet.ipv4">IP Address</SelectItem>
                        
                        <div className="px-2 py-1.5 text-xs font-bold text-slate-400">Location</div>
                        <SelectItem value="location.city">City</SelectItem>
                        <SelectItem value="location.country">Country</SelectItem>
                        
                        <div className="px-2 py-1.5 text-xs font-bold text-slate-400">Commerce</div>
                        <SelectItem value="commerce.productName">Product Name</SelectItem>
                        <SelectItem value="commerce.price">Price</SelectItem>
                        
                        <div className="px-2 py-1.5 text-xs font-bold text-slate-400">Others</div>
                        <SelectItem value="image.avatar">Avatar Image</SelectItem>
                        <SelectItem value="date.recent">Recent Date</SelectItem>
                        <SelectItem value="phone.number">Phone Number</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <div className="flex items-end pb-0.5">
                  <Button variant="ghost" size="icon" onClick={() => removeField(index)} className="text-destructive hover:bg-destructive/10 rounded-xl">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
            {tempSchema.length === 0 && (
              <div className="text-center py-12 border-2 border-dashed rounded-3xl text-slate-400">
                Add fields to define your mock response body
              </div>
            )}
            <Button variant="outline" onClick={addField} className="w-full border-dashed border-2 py-6 rounded-2xl hover:bg-primary/5 hover:text-primary transition-all">
              <Plus className="w-4 h-4 mr-2" />
              Add Field
            </Button>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="ghost" onClick={() => setSchemaOpen(false)} className="rounded-xl">Cancel</Button>
            <Button onClick={() => updateSchema.mutate()} disabled={updateSchema.isPending} className="rounded-xl px-8">
              {updateSchema.isPending ? "Saving..." : "Save Schema"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
