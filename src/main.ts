import { Component, computed, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { projects, experience } from './portfolio-data';

@Component({
  selector: 'app-root',
  template: `
    <a class="skip" href="#main">Skip to content</a>
    <header class="navigation"><a class="wordmark" href="#">EW<span> / ENGINEERING</span></a><nav aria-label="Main navigation"><a href="#experience">Work Experience</a><a href="#projects">Projects</a><a href="#about">About</a><a href="#contact">Contact</a><a class="nav-resume" href="#resume">Resume</a></nav></header>
    <main id="main">
      <section class="hero wrap">
        <div class="hero-copy"><p class="eyebrow">ELIJAH WEDDLE · ST. LOUIS, MO</p><h1>Thoughtful design.<br>Practical <em>engineering.</em></h1><p class="intro">I connect mechanical systems, software, and people to solve problems in robotics, automation, and manufacturing.</p><div class="actions"><a class="button primary" href="#projects">Explore projects</a><a class="text-link" href="assets/documents/elijah-weddle-resume.pdf">View resume</a></div><div class="hero-note">Mechanical engineering <span>/</span> Mechatronics <span>/</span> Automation</div></div>
        <figure class="hero-image"><img src="assets/rover.jpg" alt="Mars rover prototype assembled on a workbench"><figcaption><span>FROM CONCEPT TO HARDWARE</span><span>Robotics & systems integration</span></figcaption></figure>
      </section>
      <div class="experience-strip"><div class="wrap strip-inner"><span class="eyebrow">EXPERIENCE ACROSS</span><span>Aerospace</span><span>Industrial automation</span><span>Manufacturing</span><span>Military service</span></div></div>
      <section id="experience" class="wrap section work-experience" aria-labelledby="experience-title">
        <div class="section-top"><div><p class="eyebrow">WORK EXPERIENCE</p><h2 id="experience-title">Engineering in practice.</h2></div><p>A foundation across aerospace, automation,<br>manufacturing, and military service.</p></div>
        <div class="experience-list">@for (role of experience; track role.organization) {
          <article class="experience-row"><div><p class="experience-focus">{{role.focus}}</p><div class="experience-heading">@if (role.organization === 'Military service') {<span class="military-logos"><span class="employer-logo military-logo"><img src="assets/logos/us-army.svg" alt="U.S. Army" width="42" height="42" loading="lazy"></span><span class="employer-logo military-logo"><img src="assets/logos/illinois-national-guard.png" alt="Illinois National Guard" width="42" height="42" loading="lazy"></span></span>}@if (role.logo) {<span class="employer-logo" [class.employer-logo-dark]="role.logoDark"><img [src]="role.logo" alt="" width="72" height="42" loading="lazy"></span>}<h3>{{role.organization}}</h3></div></div><div><p>{{role.summary}}</p>@if (role.href) {<a class="text-link" [href]="role.href">{{role.linkLabel}}</a>}</div></article>
        }</div>
      </section>
      <section id="projects" class="wrap section"><div class="section-top"><div><p class="eyebrow">PROJECTS</p><h2>Ideas made tangible.</h2></div><p>Hands-on projects at the intersection<br>of physical systems and software.</p></div>
        <div class="filters" role="group" aria-label="Filter projects">@for (filter of filters; track filter) {<button type="button" [class.active]="selected() === filter" [attr.aria-pressed]="selected() === filter" (click)="selected.set(filter)">{{filter}}</button>}</div>
        <p class="filter-count" role="status">{{visible().length}} of {{projects.length}} projects</p>
        <div class="project-grid" aria-live="polite">@for (project of visible(); track project.title) {<article class="project"><div class="project-image" [class.diagram]="project.category === 'Simulation'"><img [src]="project.image" [alt]="project.alt" loading="lazy"></div><div class="project-info"><p class="eyebrow">{{project.label}}</p><h3>{{project.title}}</h3><p>{{project.description}}</p><div class="tags">@for (tag of project.tags; track tag) {<span>{{tag}}</span>}</div>@if (project.href) {<a class="text-link" [href]="project.href" [attr.target]="project.href.startsWith('https') ? '_blank' : null" rel="noreferrer">{{project.linkLabel}}</a>}</div></article>}</div>
      </section>
      <section id="about" class="about"><div class="wrap about-grid"><div><p class="eyebrow">ABOUT</p><h2>Built on curiosity.<br>Grounded in experience.</h2><img class="portrait" src="assets/profile_pic.jpeg" alt="Elijah Weddle" loading="lazy"></div><div class="about-body"><p class="large">I enjoy the space where physical systems meet thoughtful software.</p><p>My work spans mechanical design, sensor integration, manufacturing tools, and engineering workflows. I value collaboration, clear communication, and simple solutions that hold up in practice.</p><p>I’m strongest in collaborative environments where a practical understanding of hardware, thoughtful analysis, and clear communication all matter.</p><div class="toolkit"><h3>What I bring to a team</h3><dl><div><dt>Mechanical</dt><dd>CAD · Mechanism design · Prototyping · Test fixtures</dd></div><div><dt>Controls & robotics</dt><dd>C/C++ · Microcontrollers · Sensors · Actuation</dd></div><div><dt>Software & data</dt><dd>Python · JavaScript · Modeling · Visualization</dd></div><div><dt>Manufacturing</dt><dd>Process improvement · Automation · System integration</dd></div></dl></div></div></div></section>
      <section id="contact" class="wrap contact section"><p class="eyebrow">CONTACT</p><h2>Have a challenging<br>engineering problem?</h2><p>I’m interested in mechatronics, robotics, manufacturing, and automation opportunities. Based in St. Louis; open to relocation.</p><div class="actions"><a class="button primary" href="mailto:elijah.r.weddle@gmail.com">Get in touch</a><a class="text-link" href="https://www.linkedin.com/in/elijah-weddle" target="_blank" rel="noreferrer">LinkedIn</a><a class="text-link" href="https://github.com/ElijahWeddle" target="_blank" rel="noreferrer">GitHub</a></div></section>
      <section id="resume" class="resume-section" aria-labelledby="resume-title"><div class="wrap resume-inner"><div><p class="eyebrow">RESUME</p><h2 id="resume-title">The full picture.</h2><p>Explore my background, engineering experience, and skills in one document.</p></div><a class="button primary" href="assets/documents/elijah-weddle-resume.pdf">View resume PDF</a></div></section>
    </main><footer class="wrap"><span>© {{year}} Elijah Weddle</span><a href="assets/documents/elijah-weddle-resume.pdf">Download resume</a><a href="#">Back to top</a></footer>
  `
})
class Portfolio {
  readonly year = new Date().getFullYear();
  readonly filters = ['All work', 'Robotics', 'Simulation', 'Automation', 'Web tools'];
  readonly selected = signal('All work');
  readonly projects = projects;
  readonly experience = experience;
  readonly visible = computed(() => this.projects.filter(p => this.selected() === 'All work' || p.category === this.selected()));
}
bootstrapApplication(Portfolio).catch(console.error);
