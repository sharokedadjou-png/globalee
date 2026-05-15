-- Seed templates data
INSERT INTO templates (name, slug, description, is_premium) VALUES
    ('Modern CV', 'modern-cv', 'Design épuré et moderne avec timeline verticale', false),
    ('Classic CV', 'classic-cv', 'Format classique traditionnel, universellement accepté', false),
    ('Minimalist CV', 'minimalist-cv', 'Design minimaliste en noir et blanc', false),
    ('Executive CV', 'executive-cv', 'Pour cadres et executives, design premium', true),
    ('Creative CV', 'creative-cv', 'Design créatif avec sections colorées', true),
    ('Tech CV', 'tech-cv', 'Optimisé pour CV tech avec section compétences avancée', false);
