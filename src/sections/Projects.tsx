import { useEffect, useRef } from 'react';
import { Tag, FileText, ExternalLink, Building2, Flower2 } from 'lucide-react';

const BASE = import.meta.env.BASE_URL;

type ProjectFileType = 'pdf' | 'pptx' | 'html' | 'website';

interface Project {
  title: string;
  category: string;
  /** A two-paragraph portfolio introduction: context/purpose, then technical focus/significance. */
  introduction: string[];
  image?: string;
  tags: string[];
  fileUrl?: string;
  fileType?: ProjectFileType;
}

// -----------------------------------------------------------------------------
// CIVIL ENGINEERING PROJECTS
// -----------------------------------------------------------------------------

const civilEngineeringProjects: Project[] = [
  {
    title: 'Improving Pedestrian Safety at Finch Ave W and Weston Rd',
    category: 'Transportation / Safety Engineering',
    introduction: [
      'This project examines pedestrian safety at the intersection of Finch Avenue West and Weston Road in Toronto. Intersections bring pedestrians and motor vehicles into close proximity, so their layout and operation have an important influence on how safely people can move through an urban area. The project focuses on a location identified in the original project description as a high-risk pedestrian intersection and considers how its existing conditions could be improved through transportation engineering.',
      'The work brings together traffic safety analysis and improvement recommendations, including traffic signal timing optimization, crosswalk enhancements, and pedestrian refuge island proposals. These measures address both the operation of the intersection and the physical space provided for people crossing the road. The project demonstrates an approach to transportation planning that considers pedestrian movement as an essential part of intersection design. It is included in this portfolio as an example of applying safety-focused analysis to a practical urban transportation challenge.'
    ],
    image: `${BASE}projects/Improving Pedestrian Safety at Finch Ave W and Weston Rd.png`,
    tags: ['Traffic Safety', 'Pedestrian Infrastructure', 'Intersection Design', 'Transportation Planning'],
    fileUrl: `${BASE}projects/Improving Pedestrian Safety at Finch Ave W and Weston Rd.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Suspended Pedestrian Bridge Design - Ácora, Peru',
    category: 'Bridge Engineering / International Development',
    introduction: [
      'This project involved the structural design of a proposed 65.5-metre suspended pedestrian bridge in Ácora, Peru. Developed through Engineers in Action, the bridge was intended to improve pedestrian connectivity for approximately 300 residents. The project provided an opportunity to consider how structural engineering can respond to a community infrastructure need, while accounting for the performance and support requirements of a long-span pedestrian crossing.',
      'The design work included evaluating structural configurations, optimizing abutment arrangements, and preparing construction documentation. The proposed design achieved a factor of safety of 3.46. My documented role was to co-lead the structural design, contributing to the technical development of the bridge and its supporting arrangements. This project demonstrates the relationship between structural analysis, engineering safety, design documentation, and the wider purpose of infrastructure in serving communities.'
    ],
    image: `${BASE}projects/proposed_design.png`,
    tags: ['Bridge Design', 'Structural Analysis', 'International Development', 'AutoCAD'],
    fileUrl: `${BASE}projects/aguas_calientes_portfolio.html`,
    fileType: 'html',
  },
  {
    title: 'Lynde Creek Watershed Delineation',
    category: 'GIS / Water Resources',
    introduction: [
      'This project uses geographic information systems to examine the land area that drains toward the Lynde Creek watershed. Watershed delineation is an important part of water-resources engineering because it helps define the area contributing runoff to a particular drainage system. The project combines watershed delineation with topographic analysis to represent the physical drainage area and its associated stream network.',
      'ArcGIS Pro was used to develop hydrological models and stream network mapping for environmental assessment and flood-risk evaluation. The work demonstrates how spatial data and terrain-based analysis can be organized into useful representations of a watershed. Within this portfolio, the project highlights my experience with GIS-based water-resources analysis and the use of mapped information to support environmental and infrastructure planning.'
    ],
    image: `${BASE}projects/Lynde Creek WaterShed Delineation.png`,
    tags: ['ArcGIS Pro', 'Hydrology', 'Environmental', 'Watershed Analysis'],
    fileUrl: `${BASE}projects/Lynde Creek Watershed Delineation in ArcGIS Pro.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Precipitation Data Interpolation',
    category: 'GIS / Data Analysis',
    introduction: [
      'This project investigates the spatial distribution of precipitation across the Toronto area using geographic information systems. Rainfall measurements are commonly recorded at individual locations, while water-resources planning often requires an understanding of how precipitation varies across a broader region. Spatial interpolation provides a way to estimate values between observation points and represent those patterns as a continuous surface.',
      'The project applies inverse distance weighting (IDW) interpolation to precipitation data and produces rainfall distribution maps for hydrological modelling and infrastructure-planning applications. The work demonstrates the use of GIS tools to process spatial datasets and communicate geographic patterns visually. It is included in the portfolio as an example of applying data analysis and spatial representation to a water-resources question.'
    ],
    image: `${BASE}projects/Idw Interpolated 2022.png`,
    tags: ['ArcGIS', 'IDW Interpolation', 'Data Analysis', 'Hydrology'],
    fileUrl: `${BASE}projects/Areal Average and Spatial Interpolation of Precipitation Data in ArcGIS Pro.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Geological Modeling Report',
    category: 'Geotechnical Engineering',
    introduction: [
      'This project focuses on representing subsurface conditions through three-dimensional geological modelling. Understanding the arrangement of geological materials beneath a site is relevant to geotechnical engineering because subsurface conditions inform site characterization and the planning of structural foundations. The report uses geological modelling and subsurface analysis to organize information about the site into a form that can be interpreted spatially.',
      'The work includes the development of contour maps and cross-sectional views to communicate the interpreted subsurface conditions. These visual outputs provide different perspectives on the geological model and support the broader purpose of site characterization for foundation planning. The project demonstrates the value of combining technical modelling with clear visual documentation, and it highlights my exposure to geotechnical analysis and the interpretation of subsurface information.'
    ],
    image: `${BASE}projects/Geological Modeling Report.png`,
    tags: ['Geotechnical', '3D Modeling', 'Site Analysis', 'Foundation Design'],
    fileUrl: `${BASE}projects/Geological Modeling Report.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Warren Truss Bridge Design',
    category: 'Structural / Bridge Engineering',
    introduction: [
      'This project involved the design and fabrication of a 70-centimetre arched Warren truss bridge. A truss bridge relies on a connected arrangement of structural members to carry loads, making the selection and arrangement of members central to its performance. The project provided a practical setting for applying structural design concepts to a physical model and considering the relationship between a structure’s geometry, material use, and ability to carry load.',
      'The completed design achieved a reported load-to-weight efficiency ratio of 234.6. The work also incorporated CAD-based structural analysis and full-scale cost modelling, connecting the physical prototype with analytical and practical design considerations. This project demonstrates an integrated approach to structural engineering: developing a configuration, assessing its performance, fabricating a model, and considering the cost implications of a larger-scale design.'
    ],
    image: `${BASE}projects/Warren Truss.png`,
    tags: ['Structural Analysis', 'AutoCAD', 'Fabrication', 'Cost Modeling'],
    fileUrl: `${BASE}projects/Bridge Design Culminating -1.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Bahen Courtyard Site Analysis',
    category: 'Construction / Site Planning',
    introduction: [
      'This project examines the Bahen Centre courtyard at the University of Toronto through a site-planning and spatial-analysis lens. Understanding how a site is arranged is an important part of construction and civil engineering work because building placement, access points, and circulation patterns influence how people use and move through a space. The project documents the courtyard’s layout and considers the relationships between its built elements and movement areas.',
      'The analysis includes building layout, access points, circulation patterns, and spatial-planning documentation, with Revit identified among the project tools. These elements provide a structured description of the site and communicate how its different components relate to one another. The project demonstrates site-analysis and documentation skills that support the interpretation of existing conditions and the communication of spatial information in a built-environment context.'
    ],
    image: `${BASE}projects/Bahen Courtyard.png`,
    tags: ['Site Planning', 'Documentation', 'Revit', 'Spatial Analysis'],
    fileUrl: `${BASE}projects/Tut18_Team165_CDS.docx.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Construction Safety Trends Analysis',
    category: 'Construction Management',
    introduction: [
      'This project examines trends in construction safety and considers the factors that can contribute to risk in construction work. Construction sites involve changing work areas, equipment, materials, and activities, so identifying recurring safety concerns is an important part of construction management. The project approaches safety as an area that can be studied through research and analysis, rather than treated only as a set of site-specific procedures.',
      'The analysis identifies key risk factors and considers mitigation strategies intended to support improved workplace safety and regulatory compliance. Its focus connects research findings with practical construction-management objectives: understanding sources of risk and considering how they may be addressed. This project demonstrates the importance of evidence-informed thinking in construction management and adds a safety and risk-management perspective to the portfolio’s broader coverage of civil engineering practice.'
    ],
    image: `${BASE}projects/Analysis of Construction Safety Trends,.png`,
    tags: ['Safety', 'Research', 'Construction Management', 'Risk Analysis'],
    fileUrl: `${BASE}projects/Analysis of Construction Safety Trends,.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Motion Commotion Transportation Debate',
    category: 'Transportation Engineering',
    introduction: [
      'Motion Commotion was a technical transportation debate associated with the Institute of Transportation Engineers (ITE) University of Toronto chapter. The activity provided an opportunity to examine transportation-related questions, develop a position, and communicate technical arguments in a competitive setting. Transportation engineering involves not only the analysis of infrastructure and systems, but also the ability to explain and defend decisions that affect mobility and the public realm.',
      'The project record identifies a third-place result in the debate. This achievement reflects participation in a technical discussion of civil infrastructure systems and the communication of transportation knowledge to an audience. The entry is included because professional engineering work depends on both technical understanding and the ability to present reasoning clearly, respond to other viewpoints, and support a position with relevant arguments.'
    ],
    image: `${BASE}projects/Motion Commotion.png`,
    tags: ['Transportation', 'Debate', 'ITE', 'Infrastructure'],
    fileUrl: `${BASE}projects/motion commotion  - Page 1.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Urban Metabolism Study - Lima, Peru',
    category: 'Environmental / Urban Planning',
    introduction: [
      'This project examines Lima, Peru, through the concept of urban metabolism: the movement and use of resources within a city. Large urban areas depend on interconnected systems for energy, water, and waste management. Studying these flows helps frame a city as a set of linked resource systems and provides a basis for considering the environmental implications of urban growth and daily activity. The project considers these systems in the context of a population of approximately 10.4 million.',
      'The study examines energy flows, water systems, waste management, and sustainability metrics. Bringing these topics together provides a broad view of how urban systems depend on resource inputs and produce outputs that must be managed. This work demonstrates an interdisciplinary approach to environmental engineering and urban planning, and it shows how data analysis can help communicate the relationships between infrastructure, resource use, and sustainability at the city scale.'
    ],
    image: `${BASE}projects/Urban Metabolism.png`,
    tags: ['Urban Planning', 'Sustainability', 'Environmental', 'Data Analysis'],
    fileUrl: `${BASE}projects/Urban Metabolism Report Konrad Yee.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Dairy Queen Site Engineering Observation',
    category: 'Site Engineering',
    introduction: [
      'This project documents an engineering observation of a Dairy Queen site, focusing on the physical features that contribute to how a developed property functions. Site observation is a useful part of civil and site engineering because it involves examining existing conditions and understanding how different site elements work together. The project considers the property as a coordinated system rather than viewing individual features in isolation.',
      'The observation covers site conditions, drainage systems, parking layout, and structural elements. These areas relate to how a site accommodates users, manages surface water, and organizes its built components. The project demonstrates attention to existing site conditions and the importance of clear technical documentation when recording infrastructure and site features. It adds a practical observation component to the portfolio alongside the more analytical design and modelling projects.'
    ],
    image: `${BASE}projects/Dairy Queen Islington Engineering Observation.png`,
    tags: ['Site Observation', 'Documentation', 'Drainage', 'Civil Design'],
    fileUrl: `${BASE}projects/Dairy Queen Islington Engineering Observation.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Steel Building Design - CIV312 Steel and Timber Design',
    category: 'Structural Engineering / Steel Building Design',
    introduction: [
      'This term project is part of CIV312: Steel and Timber Design at the University of Toronto during Fall 2026. The project statement assigns the design of a new two-storey steel office building in Québec City, Québec. The proposed building includes office space in its central and north wings, a large open area for events and exhibitions in its south wing, and a rooftop patio intended for informal use and larger gatherings. The reference structure has an overall plan footprint of 30 m by 24 m, with a 4.0 m first storey and a 3.5 m second storey. The project provides an applied setting for using structural engineering principles to design a steel building around defined architectural functions and loading requirements.',
      'The structural system combines gravity-load-carrying elements with separate lateral-force-resisting systems. Floor and roof loads are transferred through a one-way deck-slab system to joists, girders or trusses, columns, and ultimately the concrete foundation. The north-south lateral system uses braced frames, while the east-west system uses moment-resisting frames. The assignment requires the design to follow the National Building Code of Canada 2020 (NBCC 2020) and CSA S16-24, with specified 350W structural steel and 25 MPa foundation concrete. This creates an opportunity to connect load assessment, structural analysis, member selection, and code-based design within a coordinated building system.',
      'The project scope includes determining dead, live, snow, and wind effects; evaluating governing load combinations; and selecting structural members for the gravity frames, braced frames, moment-resisting frames, and roof or patio trusses. The final design brief also calls for detailed design of selected beams, columns, braces, trusses, and key steel connections, including a beam-to-column shear-tab connection, a column base plate, and a brace-to-gusset-plate connection. These requirements make the project a broad exercise in structural design, engineering judgment, and technical documentation. The design process connects structural analysis with code-based member selection and the detailing of connections needed to transfer forces safely through the building system.',
    ],
    tags: ['Steel Design', 'Structural Analysis', 'NBCC 2020', 'CSA S16-24', 'Gravity Systems', 'Braced Frames', 'Moment Frames', 'Connection Design'],
  },
];

// -----------------------------------------------------------------------------
// TIMBERFEVER DESIGN-BUILD EXPERIENCE
// -----------------------------------------------------------------------------

const designBuildProjects: Project[] = [
  {
    title: 'TimberFever 2026 - Pollinator Landing',
    category: 'Timber Design / Collaborative Design-Build',
    introduction: [
      'TimberFever is an annual design-build competition that brings together architecture and engineering students from universities across Canada to develop and construct full-scale timber structures. Founded in Toronto in 2015, the competition is organized by Moses Structural Engineers and is designed to connect classroom learning with the practical realities of design and construction. The 2026 event was hosted at Toronto Metropolitan University and brought together 96 participants from 12 universities. Participants worked in multidisciplinary teams and received guidance from practicing architects, engineers, and construction professionals, creating an environment that emphasized collaboration, rapid design development, and hands-on building.',
      'The 2026 design brief was titled “Pollinator Landing” and centred on the relationship between bees, other pollinators, food security, and urban communities. Teams were challenged to create small-scale timber structures that would provide habitat-supporting features for pollinators while also serving people through accessible spaces and community seating. The brief encouraged designs that incorporated flowering plants, including native wildflowers, and considered how pollinator-supportive spaces could be introduced into Toronto locations with limited bee presence. The theme extended beyond creating a conventional shelter: it asked students to consider biodiversity, urban habitat loss, the effects of development and paved surfaces, and how a small intervention might contribute to a wider network of pollinator-friendly spaces.',
      'As a design-build experience, TimberFever connects structural thinking with material selection, constructability, accessibility, and the communication of design ideas. The bee-focused brief highlights how the built environment can be designed to support ecological systems rather than treating landscape and habitat as secondary considerations. It also demonstrates the value of multidisciplinary teamwork: architecture, engineering, and construction perspectives must be brought together to turn a design concept into a buildable structure within a limited timeframe. In a civil engineering portfolio, the experience is relevant to timber design, practical problem-solving, environmental awareness, and communicating design decisions. The specific team concept and my individual contribution should be identified alongside the final design documentation.',
    ],
    tags: ['Timber Construction', 'Design-Build', 'Pollinator Habitat', 'Bee-Friendly Design', 'Accessibility', 'Interdisciplinary Collaboration', 'Sustainable Design'],
    fileUrl: 'https://timberfever.com/',
    fileType: 'website',
  },
];

// -----------------------------------------------------------------------------
// OTHER ENGINEERING PROJECTS
// These entries provide additional examples of transferable design, analysis,
// materials, manufacturing, robotics, and technical communication experience.
// -----------------------------------------------------------------------------

const otherProjects: Project[] = [
  {
    title: 'Etching Press Modular Cart System',
    category: 'Mechanical / Structural Design',
    introduction: [
      'This project involved the design of a modular cart and bed-stop system for a mid-century etching press. The design challenge centred on providing a mobility and support solution for a piece of equipment while accounting for the forces carried by the system. Although the application is mechanical in nature, the work draws on structural-design principles that are also relevant to civil engineering, including load paths, capacity, and the relationship between component arrangement and overall performance.',
      'The project used force modelling and load-path verification to confirm a stated load capacity of 1,400 pounds. AutoCAD and mechanical-design methods are identified in the project record, alongside team leadership and load analysis. The work demonstrates how engineering requirements can be translated into a modular design and assessed through force-based reasoning. It is included as complementary evidence of practical design, structural thinking, and collaborative problem-solving.'
    ],
    image: `${BASE}projects/Etching Press.png`,
    tags: ['AutoCAD', 'Mechanical Design', 'Load Analysis', 'Team Leadership'],
    fileUrl: `${BASE}projects/Etching Press Conceptual Design Specifications.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Cardboard Chair "Ampersand"',
    category: 'Structural / Materials',
    introduction: [
      'The Ampersand project explored the structural potential of corrugated cardboard by developing a load-bearing chair without the use of adhesives. The project required the material and form to work together so that the finished object could support a person while relying on the geometry and assembly of the cardboard components. This provides a compact example of structural design using an unconventional material and a constraint-led design approach.',
      'The project record reports a single-load capacity of 220 pounds and a sustained load of 150 pounds for 30 minutes. These performance figures provide measurable criteria for evaluating the chair design. The work demonstrates the importance of material selection, structural form, fabrication, and testing, while also exploring how design constraints can encourage more sustainable or resource-conscious approaches to product development.'
    ],
    image: `${BASE}projects/Cardboard Chair.png`,
    tags: ['Structural Design', 'Materials', 'Fabrication', 'Sustainable Design'],
    fileUrl: `${BASE}projects/PROJECT &MPERSAND.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'Deep-Sea Submersible Viewport Design',
    category: 'Materials Engineering',
    introduction: [
      'This project addresses material selection for a viewport in a deep-sea submersible pressure hull. The viewport must be considered as part of a system exposed to substantial external pressure while also meeting an optical-clarity requirement. The design problem therefore brings together material behaviour, pressure-related performance, and the functional requirements of a component used in a demanding environment.',
      'The project evaluates material selection for a stated operating depth of 6,000 metres and a pressure of 60 MPa, while considering the need for optical clarity. These requirements provide the basis for comparing materials against both mechanical and functional criteria. The work demonstrates a structured approach to engineering material selection and shows how design decisions must balance multiple performance requirements rather than optimize for a single property.'
    ],
    image: `${BASE}projects/Material Selection for Deep-Sea Submersible Pressure Hull Viewport.png`,
    tags: ['Materials Science', 'Pressure Analysis', 'Ocean Engineering'],
    fileUrl: `${BASE}projects/Material Selection for Deep-Sea Submersible Pressure Hull Viewport.pptx`,
    fileType: 'pptx',
  },
  {
    title: 'Precise Pop Cans Manufacturing Analysis',
    category: 'Manufacturing / Design',
    introduction: [
      'This project examines the design and manufacture of an aluminum beverage can through three-dimensional modelling and engineering analysis. A manufactured product must meet functional requirements while also accounting for material use, dimensional requirements, and the practical limits of its production process. The can provides a useful case for considering how geometry and material choice affect both structural performance and manufacturing efficiency.',
      'The project focuses on material efficiency, manufacturing tolerances, and structural optimization, with SolidWorks identified among the tools used. The analysis connects a digital model with the practical considerations involved in producing a consistent physical product. This entry demonstrates transferable engineering skills in CAD, design evaluation, and the consideration of manufacturing constraints—capabilities that are also valuable when developing civil engineering components and systems.'
    ],
    image: `${BASE}projects/Precise Pop Cans.png`,
    tags: ['Manufacturing', '3D Modeling', 'SolidWorks', 'Design Analysis'],
    fileUrl: `${BASE}projects/Precise Pop Cans.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'BioLegos Biomaterial Project',
    category: 'Materials / Bioengineering',
    introduction: [
      'The BioLegos project explored the development of biodegradable building blocks using sustainable materials. The concept connects material development with the built environment by considering alternatives to conventional building products. It provides an opportunity to examine how material properties, intended use, and environmental considerations can influence the design of a construction-related product.',
      'The work focused on exploring eco-friendly alternatives in construction and material science. The project is identified in the supplied file name as a collaboration involving Cristiano Da Silva and Konrad Yee. Its relevance to this portfolio lies in the relationship between materials innovation and sustainability: the selection and development of materials can influence both the performance of a product and its broader environmental considerations. The original report should be used to specify each contributor’s individual responsibilities.'
    ],
    image: `${BASE}projects/PROJECT BIOLEGOS By Cristiano Da Silva & Konrad Yee.png`,
    tags: ['Biomaterials', 'Sustainability', 'Innovation', 'Research'],
    fileUrl: `${BASE}projects/PROJECT BIOLEGOS By Cristiano Da Silva & Konrad Yee.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'E-Waste Awareness Presentation',
    category: 'Environmental Engineering',
    introduction: [
      'This presentation addresses electronic waste and its environmental impacts. Electronic products contain materials that require responsible handling at the end of their useful life, making e-waste management an important environmental issue. The project uses an educational presentation format to communicate the topic and introduce actions that can help reduce waste and encourage more responsible disposal practices.',
      'The presentation focuses on e-waste management, environmental impacts, waste reduction, and responsible disposal. Its contribution to the portfolio is its emphasis on communicating an environmental engineering issue to an audience in an accessible form. The work demonstrates that engineering communication is not limited to calculations or technical reports: it also includes explaining environmental problems and presenting practical actions that individuals and organizations can understand.'
    ],
    image: `${BASE}projects/E-waste.png`,
    tags: ['Environmental', 'Presentation', 'Sustainability', 'Education'],
    fileUrl: `${BASE}projects/E-Waste.pptx`,
    fileType: 'pptx',
  },
  {
    title: 'Paper Airplane Design',
    category: 'Aerospace / Design',
    introduction: [
      'This project explores how the geometry of a paper airplane influences its flight performance and stability. Although the scale and application are different from conventional civil infrastructure, the design task uses the same broad engineering process of defining a performance objective, considering relevant physical principles, and adjusting a design to improve its behaviour. The project focuses on aerodynamic performance through the design of different paper-airplane configurations.',
      'The work involves aerodynamic analysis and design optimization aimed at improving flight performance and stability. It demonstrates an introductory application of physics-based reasoning to a physical design problem, where changes in configuration can affect how an object behaves in motion. This project is included as complementary evidence of iterative design thinking, analysis, and the ability to relate theory to an observable physical outcome.'
    ],
    image: `${BASE}projects/Paper Airplane.png`,
    tags: ['Aerodynamics', 'Design', 'Physics', 'Optimization'],
    fileUrl: `${BASE}projects/Paper Airplane Design.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'VEX LiftBot Robotics',
    category: 'Robotics',
    introduction: [
      'This project involved the design and construction of a VEX robotics lift mechanism for competitive robotics. A lift mechanism must be organized so that its components work together to produce a controlled movement, making the arrangement of parts and the integration of the assembly important design considerations. The project provided practical experience translating a mechanical concept into a functioning robotic mechanism.',
      'The project record identifies CAD documentation and assembly drawings as part of the work. These materials communicate the mechanism’s component arrangement and provide a technical reference for construction and assembly. The project demonstrates mechanical design, CAD communication, and the coordination of individual components within a larger system. These are transferable skills for engineering work that involves modelling, technical drawings, and the development of functional assemblies.'
    ],
    image: `${BASE}projects/LiftBot.png`,
    tags: ['Robotics', 'CAD', 'VEX', 'Mechanical Design'],
    fileUrl: `${BASE}projects/Vex Liftboft.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'VEX SpeedBot Robotics',
    category: 'Robotics',
    introduction: [
      'The VEX SpeedBot project focused on the design of a high-speed robotic vehicle for tournament use. The project considered the vehicle as an integrated mechanical system, with the drive arrangement and overall configuration contributing to its intended performance. Its focus differs from the LiftBot mechanism, placing greater emphasis on vehicle movement and the design requirements associated with competitive operation.',
      'The project description identifies an omnidirectional drive system and competitive specifications for tournament play. The work demonstrates the application of mechanical design and robotics principles to a vehicle intended to move within a competitive environment. It also provides an example of how engineering design must respond to the operating context of a system, with the vehicle’s configuration selected in relation to the performance demands of its intended use.'
    ],
    image: `${BASE}projects/Speedbot.png`,
    tags: ['Robotics', 'VEX', 'Mechanical', 'Competition'],
    fileUrl: `${BASE}projects/Vex Speedbot.pdf`,
    fileType: 'pdf',
  },
  {
    title: 'ANT - Generative AI Learning Research',
    category: 'Academic Research',
    introduction: [
      'This research project examines how generative artificial intelligence may influence learning processes. The topic sits at the intersection of education and emerging technology, raising questions about how students interact with AI-supported tools and how those tools relate to the learning process. The project approaches the subject through research and conceptual mapping rather than through the design of a physical engineering system.',
      'The work includes conceptual mapping of relationships among educational technology, learning, and academic integrity. This provides a way to organize the topic and communicate connections between the use of generative AI and academic practices. The project is included as complementary evidence of research, analytical organization, and technical communication. These capabilities are relevant to engineering practice, where professionals must assess emerging tools, interpret information, and communicate the implications of new technologies responsibly.'
    ],
    image: `${BASE}projects/ANT.png`,
    tags: ['Research', 'AI', 'Education', 'Academic Integrity'],
    fileUrl: `${BASE}projects/yeekonra—ANT.pdf`,
    fileType: 'pdf',
  },
];

// -----------------------------------------------------------------------------
// REUSABLE PROJECT CARD
// -----------------------------------------------------------------------------

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const fileLabel =
    project.fileType === 'pptx'
      ? 'View Presentation'
      : project.fileType === 'html'
        ? 'View Project Portfolio'
        : project.fileType === 'website'
          ? 'Visit TimberFever Website'
          : 'View Document';

  const content = (
    <article className="project-card flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image and category */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-slate-100 via-slate-200 to-slate-300 px-6 text-center">
            {project.category.includes('Timber Design') ? (
              <Flower2 className="h-16 w-16 text-[hsl(var(--navy))]" />
            ) : (
              <Building2 className="h-16 w-16 text-[hsl(var(--navy))]" />
            )}
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[hsl(var(--navy))]">
              {project.title}
            </span>
            <span className="max-w-xs text-xs leading-5 text-slate-600">
              {project.category}
            </span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent p-4 pt-12">
          <span className="inline-flex max-w-full rounded-full bg-[hsl(var(--navy))] px-3 py-1.5 text-xs font-semibold leading-5 text-white whitespace-normal">
            {project.category}
          </span>
        </div>
        {project.fileType && (
          <div className="absolute right-4 top-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[hsl(var(--navy))] shadow-sm">
              <FileText className="h-3.5 w-3.5" />
              {project.fileType === 'website' ? 'WEBSITE' : project.fileType.toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* Full, unclamped project content */}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="mb-4 break-words text-xl font-bold leading-snug text-[hsl(var(--navy))]">
          {project.title}
        </h3>

        <div className="mb-6 space-y-4">
          {project.introduction.map((paragraph, paragraphIndex) => (
            <p
              key={`${project.title}-paragraph-${paragraphIndex}`}
              className="break-words text-sm leading-7 text-slate-600 [overflow-wrap:anywhere] md:text-[15px] md:leading-8"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* All project tags are displayed; none are hidden behind a +N label. */}
        <div className="mt-auto">
          <div className="mb-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={`${project.title}-${tag}`}
                className="inline-flex max-w-full items-start gap-1.5 rounded-md bg-slate-100 px-2.5 py-1.5 text-xs leading-5 text-slate-600"
              >
                <Tag className="mt-0.5 h-3 w-3 shrink-0" />
                <span className="break-words">{tag}</span>
              </span>
            ))}
          </div>

          {project.fileUrl && (
            <div className="border-t border-slate-100 pt-5">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--navy))] transition-colors group-hover:text-[hsl(var(--gold))]">
                {fileLabel}
                <ExternalLink className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );

  if (project.fileUrl) {
    return (
      <div
        className="reveal h-full"
        style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
      >
        <a
          href={project.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${fileLabel}: ${project.title}`}
          className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))] focus-visible:ring-offset-4"
        >
          {content}
        </a>
      </div>
    );
  }

  return (
    <div
      className="reveal h-full"
      style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
    >
      {content}
    </div>
  );
};

// -----------------------------------------------------------------------------
// MAIN PORTFOLIO SECTION
// -----------------------------------------------------------------------------

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Reveal animation is progressive enhancement; content remains visible
    // when IntersectionObserver is unavailable.
    if (typeof IntersectionObserver === 'undefined') {
      section.querySelectorAll('.reveal').forEach((element) => {
        element.classList.add('active');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    section.querySelectorAll('.reveal').forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Global portfolio introduction */}
        <div className="reveal mb-16 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[hsl(var(--gold))]">
            Engineering Portfolio
          </span>
          <h2 className="mt-3 text-4xl font-bold leading-tight text-[hsl(var(--navy))] md:text-5xl">
            Projects & Technical Experience
          </h2>
          <div className="mx-auto my-7 h-1 w-16 rounded-full bg-[hsl(var(--gold))]" />

          <div className="mx-auto max-w-4xl space-y-5 text-left">
            <p className="text-base leading-8 text-slate-600 md:text-lg md:leading-9">
              My engineering work reflects an interest in understanding how
              technical analysis and design can address practical problems in
              the built environment. Across these projects, I have explored
              structural design, transportation safety, water resources,
              geotechnical modelling, site planning, construction management,
              environmental systems, and the design of steel and timber
              structures. The projects vary in scale and application, but
              each provides an opportunity to communicate an engineering
              problem, describe the approach taken, and identify the technical
              considerations that shape a proposed solution.
            </p>
            <p className="text-base leading-8 text-slate-600 md:text-lg md:leading-9">
              The civil engineering projects form the core of this portfolio.
              They include work on pedestrian and bridge infrastructure,
              watershed and precipitation analysis, geological modelling,
              structural design, steel building design, site observation,
              construction safety, and urban resource systems. The CIV312
              Steel and Timber Design term project adds a building-scale
              structural design example, covering gravity systems, lateral
              frames, member selection, and steel connections under Canadian
              design standards.
            </p>
            <p className="text-base leading-8 text-slate-600 md:text-lg md:leading-9">
              The additional engineering projects broaden this picture through
              examples from mechanical and structural design, materials
              selection, manufacturing, environmental communication,
              robotics, and research. A separate design-build section presents
              TimberFever 2026 and its Pollinator Landing theme, which linked
              timber construction with bee habitat, urban biodiversity,
              accessibility, and community use. Together, these experiences
              develop transferable abilities such as modelling, analysis,
              design iteration, fabrication, problem-solving, and technical
              communication. The portfolio is intended to show both the range
              of topics explored and the common engineering habits that connect
              them: defining requirements, evaluating alternatives,
              communicating results, and considering how a design or analysis
              will be used.
            </p>
            <p className="text-base leading-8 text-slate-600 md:text-lg md:leading-9">
              Each entry includes a project-specific introduction, its
              technical focus, and links to the available supporting work.
              The introductions provide context for interpreting each item
              and explain its relevance to my developing engineering skills.
              Where a project was completed collaboratively, the final
              portfolio should also identify the specific work contributed by
              each team member so that the reader can distinguish the overall
              project outcome from my individual responsibilities.
            </p>
          </div>
        </div>

        {/* Civil engineering projects */}
        <div className="mb-20">
          <div className="reveal mb-9 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[hsl(var(--navy))] to-transparent" />
            <h3 className="text-center text-2xl font-bold text-[hsl(var(--navy))] md:text-3xl">
              Civil Engineering Projects
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[hsl(var(--navy))] to-transparent" />
          </div>

          <div className="grid items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
            {civilEngineeringProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* TimberFever / design-build experience */}
        <div className="mb-20">
          <div className="reveal mb-9 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent" />
            <h3 className="text-center text-2xl font-bold text-[hsl(var(--navy))] md:text-3xl">
              TimberFever & Design-Build Experience
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent" />
          </div>

          <div className="grid items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
            {designBuildProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index + civilEngineeringProjects.length}
              />
            ))}
          </div>
        </div>

        {/* Other engineering projects */}
        <div>
          <div className="reveal mb-9 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
            <h3 className="text-center text-2xl font-bold text-slate-700 md:text-3xl">
              Other Engineering Projects
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
          </div>

          <div className="grid items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index + civilEngineeringProjects.length + designBuildProjects.length}
              />
            ))}
          </div>
        </div>

        {/* Portfolio closing statement */}
        <div className="reveal mx-auto mt-20 max-w-4xl border-t border-slate-200 pt-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[hsl(var(--gold))]">
            Continuing Development
          </span>
          <h3 className="mt-3 text-2xl font-bold text-[hsl(var(--navy))] md:text-3xl">
            Developing an Engineering Perspective
          </h3>
          <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg md:leading-9">
            Taken together, these projects provide a record of technical
            exploration across several areas of engineering. They show how
            design, analysis, modelling, observation, and communication can
            be applied to different types of problems. As I continue to
            develop as a civil engineer, I will use these experiences as a
            foundation for more advanced work and a clearer understanding of
            the responsibilities involved in planning, designing, and
            improving infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
