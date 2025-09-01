import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share2, Bookmark, Clock, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ContentCardProps {
  title: string;
  description: string;
  category: string;
  duration: string;
  likes: number;
  views: number;
  imageUrl: string;
  author: {
    name: string;
    avatar: string;
  };
  variant?: 'default' | 'compact';
}

const ContentCard: React.FC<ContentCardProps> = ({
  title,
  description,
  category,
  duration,
  likes,
  views,
  imageUrl,
  author,
  variant = 'default'
}) => {
  const categoryColors: Record<string, string> = {
    Finance: 'bg-accent-green text-white',
    Education: 'bg-accent-blue text-white',
    Health: 'bg-accent-purple text-white',
    Career: 'bg-accent-orange text-white',
  };

  if (variant === 'compact') {
    return (
      <Card className="overflow-hidden hover:shadow-card transition-all cursor-pointer group">
        <div className="flex gap-4 p-4">
          <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute bottom-1 right-1 bg-background/90 backdrop-blur-sm px-1.5 py-0.5 rounded text-xs">
              {duration}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', categoryColors[category])}>
                {category}
              </span>
            </div>
            <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {views.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                {likes.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden hover:shadow-card transition-all cursor-pointer group">
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className={cn('px-3 py-1 rounded-full text-sm font-medium', categoryColors[category])}>
            {category}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span className="text-xs">{duration}</span>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <img 
            src={author.avatar} 
            alt={author.name}
            className="w-8 h-8 rounded-full"
          />
          <span className="text-sm font-medium flex-1">{author.name}</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="gap-1 px-2">
              <Heart className="w-4 h-4" />
              <span className="text-xs">{likes.toLocaleString()}</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-1 px-2">
              <MessageCircle className="w-4 h-4" />
              <span className="text-xs">12</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-1 px-2">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
          <Button variant="ghost" size="sm" className="px-2">
            <Bookmark className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ContentCard;