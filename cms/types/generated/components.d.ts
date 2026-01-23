import type { Schema, Struct } from '@strapi/strapi';

export interface ResumeEducation extends Struct.ComponentSchema {
  collectionName: 'components_resume_educations';
  info: {
    description: '';
    displayName: 'Education';
  };
  attributes: {
    degree: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    institution: Schema.Attribute.String & Schema.Attribute.Required;
    period: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ResumeExperience extends Struct.ComponentSchema {
  collectionName: 'components_resume_experiences';
  info: {
    description: '';
    displayName: 'Experience';
  };
  attributes: {
    company: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    period: Schema.Attribute.String & Schema.Attribute.Required;
    role: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ResumeProjectCategory extends Struct.ComponentSchema {
  collectionName: 'components_resume_project_categories';
  info: {
    description: '';
    displayName: 'ProjectCategory';
  };
  attributes: {
    items: Schema.Attribute.Component<'resume.project-item', true>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ResumeProjectItem extends Struct.ComponentSchema {
  collectionName: 'components_resume_project_items';
  info: {
    description: '';
    displayName: 'ProjectItem';
  };
  attributes: {
    description: Schema.Attribute.Text;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ResumeSkillCategory extends Struct.ComponentSchema {
  collectionName: 'components_resume_skill_categories';
  info: {
    description: '';
    displayName: 'SkillCategory';
  };
  attributes: {
    items: Schema.Attribute.Component<'resume.skill-item', true>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ResumeSkillItem extends Struct.ComponentSchema {
  collectionName: 'components_resume_skill_items';
  info: {
    description: '';
    displayName: 'SkillItem';
  };
  attributes: {
    level: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'resume.education': ResumeEducation;
      'resume.experience': ResumeExperience;
      'resume.project-category': ResumeProjectCategory;
      'resume.project-item': ResumeProjectItem;
      'resume.skill-category': ResumeSkillCategory;
      'resume.skill-item': ResumeSkillItem;
    }
  }
}
