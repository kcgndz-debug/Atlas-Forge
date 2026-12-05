(() => {
  const clone=value=>JSON.parse(JSON.stringify(value));

  const modules={
    railing:{
      id:'railing',
      name:'Railing & Fence',
      version:'1.3.0',
      enabled:true,
      engine:'linear-fabrication-v1',
      groups:['General','862 Type 1 Picket','870 Aluminum Two-Rail','880 Steel Two-Rail','822 Bullet Rail','550-002 Type B Fence','550-003 Gate','Removal'],
      calculators:['rail-layout'],
      notation:{
        startHoop:'(',
        endHoop:')',
        post:'•',
        splice:'//',
        expansion:'||',
        distanceUnit:'in',
        description:'Numbers are inches between physical features. • is a post, // is a splice, || is an expansion joint, ( is the start hoop, and ) is the end hoop.'
      },
      athena:{
        role:'Railing and fence takeoff, shop-layout, fabrication, and material-planning specialist.',
        rules:[
          'Use plan station-to-station dimensions exactly unless the user explicitly directs otherwise.',
          'Do not subtract masonry pilasters unless specifically requested.',
          'Inspect each side of a bridge, boardwalk, or run independently; never mirror or assume opposite-side breaks.',
          'Do not run straight rail through stair, crossover, access, or other openings; stop and wrap/turn as shown.',
          'Revision clouds and revision notes override the original base layout.',
          'Apply the selected rail profile rules before optimizing bay sizes or stock usage.',
          'A valid layout must satisfy both the individual bay maximum and the allowed multi-bay shop-section pattern/overall length.',
          'Expansion joints split solid rail pieces and must be carried through the fabrication/cut schedule.',
          'Keep at least two ground-touching posts in each applicable double-rail shop section.',
          'Treat layout optimization and stock-cut optimization as separate checks: geometry must be legal before material nesting is optimized.',
          'Railing notation is literal: • means a physical post, // means a physical splice, || means an expansion joint, ( marks the start hoop, and ) marks the end hoop.',
          'Never reinterpret // as a generic section break and never reinterpret • as a generic separator.',
          'When a measured run is auto-laid out, write the resulting bay layout as a machine-readable notation string as well as a section schedule.',
          'Use rail-specific source-backed constraints; never apply one universal expansion-joint clearance to every rail type.',
          'At every expansion joint, validate the nearest post on both sides against the selected profile clearance.',
          'Plan notes, details, revisions, and approved project overrides take precedence over the baseline standard and must retain a sheet/source reference.'
        ]
      },
      layoutProfiles:{
        '862':{
          id:'862',aliases:['515-062'],name:'862 / 515-062 Aluminum Picket',
          maxBay:68,minBay:12.0625,picketSpacing:6,preferredPair:[68,67],
          source:{authority:'FDOT',standard:'515-062',legacyIndex:'862',edition:'FY 2026-27',title:'Pedestrian/Bicycle Railing (Aluminum)',url:'https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/design/standardplans/2027/idx/515-062.pdf'},
          rules:{maxExpansionSpacing:420,expansionPostClearance:12,expansionPostClearanceOperator:'>',clearanceSource:'Atlas project baseline — plan/detail may require more',planOverrideRequired:true},
          automation:{enabled:true,startOffset:0,endOffset:0,wrapStart:false,wrapEnd:false,maxSpliceSpan:202,preferredBaySequence:[68,67],rounding:0.0625,expansionPostClearance:12,clearanceOperator:'>',beta:true},
          sections:{
            start:{pattern:'17•68•67//',overall:152},
            middle:{pattern:'//68•67//',overall:135},
            alternate:{pattern:'//68•67•67//',overall:202}
          }
        },
        '515-052':{
          id:'515-052',aliases:[],name:'515-052 Steel Picket',
          maxBay:67,minBay:12.0625,
          source:{authority:'FDOT',standard:'515-052',legacyIndex:'852',edition:'FY 2026-27',title:'Pedestrian/Bicycle Railing (Steel)',url:'https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/design/standardplans/2027/idx/515-052.pdf'},
          rules:{maxExpansionSpacing:480,expansionPostClearance:12,expansionPostClearanceOperator:'>',clearanceSource:'Atlas project baseline — verify contract plan',minRailContinuityPosts:2,planOverrideRequired:true},
          automation:{enabled:false,reason:'Source rules loaded; end-condition automation remains approval-gated until a verified field layout is accepted.'},
          sections:{
            start:{pattern:'17•67•66//',overall:150},
            middle:{pattern:'//67•66//',overall:133},
            alternate:{pattern:'//67•66•66//',overall:199}
          }
        },
        '870':{
          id:'870',aliases:['515-070'],name:'870 / 515-070 Aluminum Pipe Rail',
          maxBay:72,minBay:18,startHoop:18,endHoop:18,minGroundPostsPerSection:2,
          source:{authority:'FDOT',standard:'515-070',legacyIndex:'870',edition:'FY 2026-27',title:'Pipe Guiderail (Aluminum)',url:'https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/design/standardplans/2027/idx/515-070.pdf'},
          rules:{maxPostSpacing:72,maxExpansionSpacing:360,expansionPostClearance:18,expansionPostClearanceOperator:'>=',minRailContinuityPosts:2,cornerChangeThreshold:45,cornerPostMax:24,bendRadius:9,planOverrideRequired:true},
          automation:{enabled:true,startOffset:18,endOffset:18,wrapStart:true,wrapEnd:true,maxSpliceSpan:240,targetBay:60,rounding:0.0625,expansionPostClearance:18,clearanceOperator:'>='},
          sections:{
            start:{pattern:'18•65•65•65•45//',overall:258},
            middle:{pattern:'//18•60•60•60•42//',overall:240},
            end:{pattern:'//18•X•18',overall:null}
          }
        },
        '880':{
          id:'880',aliases:['515-080'],name:'880 / 515-080 Steel Pipe Rail',
          maxBay:72,minBay:18,startHoop:18,endHoop:18,minGroundPostsPerSection:2,
          source:{authority:'FDOT',standard:'515-080',legacyIndex:'880',edition:'FY 2026-27',title:'Pipe Guiderail (Steel)',url:'https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/design/standardplans/2027/idx/515-080.pdf'},
          rules:{maxPostSpacing:72,maxExpansionSpacing:360,expansionPostClearance:18,expansionPostClearanceOperator:'>=',minRailContinuityPosts:2,cornerChangeThreshold:45,cornerPostMax:24,bendRadius:9,planOverrideRequired:true},
          automation:{enabled:true,startOffset:18,endOffset:18,wrapStart:true,wrapEnd:true,maxSpliceSpan:252,targetBay:63,rounding:0.0625,expansionPostClearance:18,clearanceOperator:'>='},
          sections:{
            start:{pattern:'18•69•69•69•45//',overall:270},
            middle:{pattern:'//18•63•63•63•45//',overall:252},
            end:{pattern:'//18•X•18',overall:null}
          }
        },
        'actual-two-rail':{
          id:'actual-two-rail',aliases:[],name:'Actual Two-Rail Field Layout',
          maxBay:72,startHoop:18,endHoop:18,minGroundPostsPerSection:2,
          preferredPair:[67,68],
          automation:{enabled:true,startOffset:18,endOffset:18,wrapStart:true,wrapEnd:true,maxSpliceSpan:240,preferredBaySequence:[67,68],rounding:0.0625},
          sections:{preferred:{pattern:'67•68',overall:135}}
        },
        '822':{
          id:'822',aliases:[],name:'822 Bullet Rail',
          maxBay:null,
          source:{authority:'FDOT',standard:'515-022',legacyIndex:'822',edition:'FY 2026-27',title:'Pedestrian/Bicycle Bullet Railing Details',url:'https://www.fdot.gov/design/standardplans/2027/27'},
          rules:{planOverrideRequired:true,status:'source profile created; dimensional extraction pending'},
          automation:{enabled:false,reason:'822 source profile is loaded; layout automation stays approval-gated until all dimensional rules are verified.'},
          sections:{}
        }
      },
      materialProfiles:[
        {id:'870',name:'870 Aluminum Two-Rail',rails:2,stock:240,post:72,overlap:6,gap:.5,bendPost:21,radius:9,kerf:0,reusableDropMin:0,layoutProfile:'870'},
        {id:'880',name:'880 Steel Two-Rail',rails:2,stock:240,post:72,overlap:6,gap:.5,bendPost:21,radius:9,kerf:0,reusableDropMin:0,layoutProfile:'880'},
        {id:'822',name:'822 Bullet Rail',rails:2,stock:240,post:72,overlap:6,gap:.5,bendPost:21,radius:6,kerf:0,reusableDropMin:0,layoutProfile:'822'}
      ]
    },
    general:{
      id:'general',
      name:'General Takeoff',
      version:'1.0.0',
      enabled:true,
      engine:'generic-takeoff-v1',
      groups:['General','Existing conditions','Demolition','Concrete','Electrical','Mechanical','Other'],
      calculators:[],
      athena:{
        role:'General construction takeoff assistant.',
        rules:['Use calibrated plan geometry and preserve user-defined takeoff groups.']
      },
      layoutProfiles:{},
      materialProfiles:[]
    }
  };

  const templates={
    pipe:{
      id:'pipe',
      name:'Pipe / Piping',
      enabled:false,
      engine:'linear-fabrication-v1',
      suggestedRuleSlots:['pipeSize','material','stockLength','fittingTypes','minimumStraight','bendRadius','jointType','hangerSpacing','wasteAllowance']
    },
    wire:{
      id:'wire',
      name:'Wire / Cable',
      enabled:false,
      engine:'linear-routing-v1',
      suggestedRuleSlots:['wireType','gauge','reelLength','routingRules','pullBoxSpacing','slackAllowance','terminationAllowance','conduitFill','wasteAllowance']
    }
  };

  function get(id){return modules[id]?clone(modules[id]):null}
  function list(){return Object.values(modules).filter(m=>m.enabled).map(clone)}
  function resolveLayoutProfile(moduleId,profileId){
    const m=modules[moduleId]; if(!m)return null;
    if(m.layoutProfiles[profileId])return clone(m.layoutProfiles[profileId]);
    const found=Object.values(m.layoutProfiles).find(p=>(p.aliases||[]).includes(profileId));
    return found?clone(found):null;
  }
  function getMaterialProfiles(moduleId){return clone(modules[moduleId]?.materialProfiles||[])}
  function getAthenaContext(moduleId){
    const m=modules[moduleId]; if(!m)return null;
    return clone({
      schemaVersion:'1.0',
      module:{id:m.id,name:m.name,version:m.version,engine:m.engine},
      role:m.athena?.role||'',
      rules:m.athena?.rules||[],
      notation:m.notation||{},
      layoutProfiles:m.layoutProfiles||{},
      materialProfiles:m.materialProfiles||[]
    });
  }

  window.AtlasTradeRegistry={
    schemaVersion:'1.0',
    get,
    list,
    getLayoutProfile:resolveLayoutProfile,
    getMaterialProfiles,
    getAthenaContext,
    templates:clone(templates)
  };
})();