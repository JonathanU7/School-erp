import React, { useState } from 'react';
import { Book, Upload, Search, Filter, Download, Eye, FileText, Video, Headphones, Plus } from 'lucide-react';
import { LibraryResource } from '../../types';

const ELibrary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  // Mock data
  const resources: LibraryResource[] = [
    {
      id: '1',
      title: 'Advanced Mathematics Textbook',
      author: 'Dr. John Smith',
      category: 'Mathematics',
      type: 'pdf',
      fileUrl: '/resources/math-textbook.pdf',
      description: 'Comprehensive guide to advanced mathematical concepts for high school students.',
      uploadedBy: 'teacher1',
      uploadDate: '2025-01-15',
      accessLevel: 'student',
    },
    {
      id: '2',
      title: 'Physics Laboratory Manual',
      author: 'Prof. Sarah Johnson',
      category: 'Physics',
      type: 'pdf',
      fileUrl: '/resources/physics-lab.pdf',
      description: 'Step-by-step laboratory experiments and procedures for physics students.',
      uploadedBy: 'teacher2',
      uploadDate: '2025-01-14',
      accessLevel: 'student',
    },
    {
      id: '3',
      title: 'English Literature Video Lectures',
      author: 'Dr. Michael Brown',
      category: 'English',
      type: 'video',
      fileUrl: '/resources/english-lectures.mp4',
      description: 'Video series covering major works in English literature.',
      uploadedBy: 'teacher3',
      uploadDate: '2025-01-13',
      accessLevel: 'student',
    },
    {
      id: '4',
      title: 'Chemistry Audio Lessons',
      author: 'Prof. Emily Davis',
      category: 'Chemistry',
      type: 'audio',
      fileUrl: '/resources/chemistry-audio.mp3',
      description: 'Audio explanations of complex chemistry concepts.',
      uploadedBy: 'teacher4',
      uploadDate: '2025-01-12',
      accessLevel: 'teacher',
    },
  ];

  const categories = ['all', 'Mathematics', 'Physics', 'Chemistry', 'English', 'Biology', 'History'];
  const types = ['all', 'book', 'pdf', 'video', 'audio'];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'book':
        return <Book className="h-5 w-5" />;
      case 'pdf':
        return <FileText className="h-5 w-5" />;
      case 'video':
        return <Video className="h-5 w-5" />;
      case 'audio':
        return <Headphones className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'book':
        return 'bg-blue-100 text-blue-800';
      case 'pdf':
        return 'bg-red-100 text-red-800';
      case 'video':
        return 'bg-purple-100 text-purple-800';
      case 'audio':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getAccessLevelColor = (level: string) => {
    switch (level) {
      case 'public':
        return 'bg-green-100 text-green-800';
      case 'student':
        return 'bg-blue-100 text-blue-800';
      case 'teacher':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">E-Library</h1>
          <p className="text-gray-600">Access digital learning resources and materials</p>
        </div>
        <button className="flex items-center space-x-2 bg-gradient-to-r from-sky-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-sky-600 hover:to-purple-700 transition-colors duration-200">
          <Plus className="h-4 w-4" />
          <span>Add Resource</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Resources</p>
              <p className="text-2xl font-bold text-gray-900">{resources.length}</p>
            </div>
            <div className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-600">
              <Book className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">PDFs</p>
              <p className="text-2xl font-bold text-red-600">
                {resources.filter(r => r.type === 'pdf').length}
              </p>
            </div>
            <div className="p-3 rounded-full bg-gradient-to-r from-red-500 to-red-600">
              <FileText className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Videos</p>
              <p className="text-2xl font-bold text-purple-600">
                {resources.filter(r => r.type === 'video').length}
              </p>
            </div>
            <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-600">
              <Video className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Audio</p>
              <p className="text-2xl font-bold text-green-600">
                {resources.filter(r => r.type === 'audio').length}
              </p>
            </div>
            <div className="p-3 rounded-full bg-gradient-to-r from-green-500 to-green-600">
              <Headphones className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search resources by title, author, or description..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              {types.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type.toUpperCase()}
                </option>
              ))}
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              <Filter className="h-4 w-4" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Resource Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource) => (
          <div key={resource.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                {getTypeIcon(resource.type)}
              </div>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getAccessLevelColor(resource.accessLevel)}`}>
                {resource.accessLevel}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
              {resource.title}
            </h3>
            
            <p className="text-sm text-gray-600 mb-2">by {resource.author}</p>
            
            <p className="text-sm text-gray-500 mb-4 line-clamp-3">
              {resource.description}
            </p>

            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                {resource.category}
              </span>
              <span className="text-xs text-gray-500">
                {new Date(resource.uploadDate).toLocaleDateString()}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-sky-500 to-purple-600 text-white px-3 py-2 rounded-lg hover:from-sky-600 hover:to-purple-700 transition-colors duration-200">
                <Eye className="h-4 w-4" />
                <span>View</span>
              </button>
              <button className="flex items-center justify-center p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <Download className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <Book className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No resources found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}

      {/* Upload Resource Modal Trigger */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="text-center">
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">Upload New Resource</h3>
          <p className="mt-1 text-sm text-gray-500">
            Share educational materials with students and teachers
          </p>
          <button className="mt-4 flex items-center space-x-2 mx-auto bg-gradient-to-r from-sky-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-sky-600 hover:to-purple-700 transition-colors duration-200">
            <Upload className="h-4 w-4" />
            <span>Upload Resource</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ELibrary;