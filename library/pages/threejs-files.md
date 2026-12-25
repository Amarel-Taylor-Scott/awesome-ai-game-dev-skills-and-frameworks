# The 468 add-on files of three.js 0.188.0

Everything under `three/addons/`, with the first sentence each file says about itself. Where a file says nothing, you see what it gives you. The sentences belong to the three.js authors (MIT).

```js
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
```

For another version: `npm install three`, then `node library/three.mjs node_modules/three`.

[(top)](#top) 1 · [Animation](#animation) 2 · [Capabilities](#capabilities) 2 · [Controls](#controls) 9 · [Csm](#csm) 5 · [Curves](#curves) 5 · [Effects](#effects) 5 · [Environments](#environments) 3 · [Exporters](#exporters) 8 · [Generators/city](#generatorscity) 12 · [Generators](#generators) 4 · [Geometries](#geometries) 9 · [Gpgpu](#gpgpu) 3 · [Helpers](#helpers) 14 · [Inspector](#inspector) 4 · [Inspector/extensions/color-grading](#inspectorextensionscolor-grading) 5 · [Inspector/extensions/color-grading/modules](#inspectorextensionscolor-gradingmodules) 15 · [Inspector/extensions/tsl-graph](#inspectorextensionstsl-graph) 2 · [Inspector/tabs](#inspectortabs) 7 · [Inspector/ui](#inspectorui) 8 · [Interaction](#interaction) 1 · [Interactive](#interactive) 4 · [Lighting](#lighting) 8 · [Lighting/vxgi](#lightingvxgi) 4 · [Lights](#lights) 7 · [Lines](#lines) 7 · [Lines/webgpu](#lineswebgpu) 3 · [Loaders](#loaders) 53 · [Loaders/collada](#loaderscollada) 2 · [Loaders/lwo](#loaderslwo) 3 · [Loaders/materialx/compile](#loadersmaterialxcompile) 1 · [Loaders/materialx](#loadersmaterialx) 10 · [Loaders/materialx/parse](#loadersmaterialxparse) 1 · [Loaders/usd](#loadersusd) 3 · [Materials](#materials) 3 · [Math](#math) 11 · [Misc](#misc) 18 · [Modifiers](#modifiers) 5 · [Objects](#objects) 13 · [Offscreen](#offscreen) 3 · [Physics](#physics) 3 · [Pipelines](#pipelines) 2 · [Postprocessing](#postprocessing) 24 · [Renderers](#renderers) 4 · [Shaders](#shaders) 35 · [Textures](#textures) 1 · [Transpiler](#transpiler) 8 · [Tsl/display](#tsldisplay) 49 · [Tsl/lighting](#tsllighting) 3 · [Tsl/lighting/data](#tsllightingdata) 5 · [Tsl/math](#tslmath) 3 · [Tsl/shadows](#tslshadows) 2 · [Tsl/utils](#tslutils) 9 · [Tsl](#tsl) 1 · [Utils](#utils) 23 · [Webxr](#webxr) 13

## (top)

| File | What it is |
|---|---|
| [Addons.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/Addons.js) | WebGL, BokehShader2 |

## Animation

| File | What it is |
|---|---|
| [AnimationClipCreator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/animation/AnimationClipCreator.js) | A utility class with factory methods for creating basic animation clips. |
| [CCDIKSolver.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/animation/CCDIKSolver.js) | This class solves the Inverse Kinematics Problem with a CCD Algorithm. |

## Capabilities

| File | What it is |
|---|---|
| [WebGL.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/capabilities/WebGL.js) | A utility module with basic WebGL 2 capability testing. |
| [WebGPU.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/capabilities/WebGPU.js) | A utility module with basic WebGPU capability testing. |

## Controls

| File | What it is |
|---|---|
| [ArcballControls.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/controls/ArcballControls.js) | Arcball controls allow the camera to be controlled by a virtual trackball with full touch support and advanced navigation functionality. |
| [DragControls.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/controls/DragControls.js) | This class can be used to provide a drag'n'drop interaction. |
| [FirstPersonControls.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/controls/FirstPersonControls.js) | This class is an alternative implementation of FlyControls. |
| [FlyControls.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/controls/FlyControls.js) | This class enables a navigation similar to fly modes in DCC tools like Blender. |
| [MapControls.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/controls/MapControls.js) | This class is intended for transforming a camera over a map from bird's eye perspective. |
| [OrbitControls.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/controls/OrbitControls.js) | Orbit controls allow the camera to orbit around a target. |
| [PointerLockControls.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/controls/PointerLockControls.js) | The implementation of this class is based on the Pointer Lock API. |
| [TrackballControls.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/controls/TrackballControls.js) | This class is similar to OrbitControls. |
| [TransformControls.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/controls/TransformControls.js) | This class can be used to transform objects in 3D space by adapting a similar interaction model of DCC tools like Blender. |

## Csm

| File | What it is |
|---|---|
| [CSM.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/csm/CSM.js) | An implementation of Cascade Shadow Maps (CSM). |
| [CSMFrustum.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/csm/CSMFrustum.js) | Represents the frustum of a CSM instance. |
| [CSMHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/csm/CSMHelper.js) | A helper for visualizing the cascades of a CSM instance. |
| [CSMShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/csm/CSMShader.js) | The object that holds the GLSL enhancements to enable CSM. |
| [CSMShadowNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/csm/CSMShadowNode.js) | An implementation of Cascade Shadow Maps (CSM). |

## Curves

| File | What it is |
|---|---|
| [CurveExtras.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/curves/CurveExtras.js) | A Granny Knot curve. |
| [NURBSCurve.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/curves/NURBSCurve.js) | This class represents a NURBS curve. |
| [NURBSSurface.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/curves/NURBSSurface.js) | This class represents a NURBS surface. |
| [NURBSUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/curves/NURBSUtils.js) | Finds knot vector span. |
| [NURBSVolume.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/curves/NURBSVolume.js) | This class represents a NURBS volume. |

## Effects

| File | What it is |
|---|---|
| [AnaglyphEffect.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/effects/AnaglyphEffect.js) | A class that creates an anaglyph effect using physically-correct off-axis stereo projection. |
| [AsciiEffect.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/effects/AsciiEffect.js) | A class that creates an ASCII effect. |
| [OutlineEffect.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/effects/OutlineEffect.js) | An outline effect for toon shaders. |
| [ParallaxBarrierEffect.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/effects/ParallaxBarrierEffect.js) | A class that creates an parallax barrier effect. |
| [StereoEffect.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/effects/StereoEffect.js) | A class that creates an stereo effect. |

## Environments

| File | What it is |
|---|---|
| [ColorEnvironment.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/environments/ColorEnvironment.js) | This class represents a scene with a uniform color that can be used as input for PMREMGenerator#fromScene. |
| [DebugEnvironment.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/environments/DebugEnvironment.js) | This class represents a scene with a very basic room setup that can be used as input for PMREMGenerator#fromScene. |
| [RoomEnvironment.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/environments/RoomEnvironment.js) | This class represents a scene with a basic room setup that can be used as input for PMREMGenerator#fromScene. |

## Exporters

| File | What it is |
|---|---|
| [DRACOExporter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/exporters/DRACOExporter.js) | An exporter to compress geometry with the Draco library. |
| [EXRExporter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/exporters/EXRExporter.js) | An exporter for EXR. |
| [GLTFExporter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/exporters/GLTFExporter.js) | An exporter for glTF 2.0. |
| [KTX2Exporter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/exporters/KTX2Exporter.js) | An exporter for KTX2. |
| [OBJExporter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/exporters/OBJExporter.js) | An exporter for OBJ. |
| [PLYExporter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/exporters/PLYExporter.js) | An exporter for PLY. |
| [STLExporter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/exporters/STLExporter.js) | An exporter for STL. |
| [USDZExporter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/exporters/USDZExporter.js) | An exporter for USDZ. |

## Generators/city

| File | What it is |
|---|---|
| [BenchGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/BenchGenerator.js) | A public street bench: timber slats carried on two cast-iron end frames that curl into armrests, with a reclined slatted backrest. |
| [CarGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/CarGenerator.js) | A low-poly car fleet with lofted bodies, circular wheel arches, curved windscreens and recessed alloy wheels. |
| [CityGeneratorUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/CityGeneratorUtils.js) | part, bumpNormal |
| [HydrantGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/HydrantGenerator.js) | A classic cast-iron fire hydrant: a stout barrel on a flared footing, capped by a domed bonnet and a hex operating nut, with two side outlet nozzles and a larger front pumper nozzle. |
| [InstancedMeshGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/InstancedMeshGenerator.js) | InstancedMeshGenerator, createInstances, updateInstances |
| [PersonGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/PersonGenerator.js) | A low-poly pedestrian crowd with shaped heads, jackets and lofted limbs. |
| [SidewalkGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/SidewalkGenerator.js) | Generates the raised sidewalk for a city's blocks: per block, a rounded-corner concrete slab rimmed by a distinct granite kerbstone that stands proud of the walking surface and drops to the road. |
| [SkyscraperGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/SkyscraperGenerator.js) | Generates intricate, tripartite "Beaux-Arts / Neo-Gothic" terracotta skyscrapers from a small set of parameters. |
| [StreetlightGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/StreetlightGenerator.js) | A NYC cobra-head streetlight: a tall tapered mast standing at the curb with a curved arm reaching out over the roadway to a drop luminaire. |
| [StreetTreeGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/StreetTreeGenerator.js) | A young street tree set in a curbside pit: a flared bark trunk rising through a cast-iron pit grate, branching into a canopy of vertex-jittered leaf clumps. |
| [TrafficlightGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/TrafficlightGenerator.js) | A NYC traffic signal: a round pole at the curb with a horizontal mast arm reaching out over the roadway to a vertical three-section signal head, plus a pedestrian-signal box on the pole. |
| [TrashcanGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/city/TrashcanGenerator.js) | The NYC green wire-mesh litter basket: a slightly tapered drum with a heavy top rim, a foot ring and a dark bag of trash inside. |

## Generators

| File | What it is |
|---|---|
| [CityGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/CityGenerator.js) | Lays out a grid of city blocks and fills each lot with a SkyscraperGenerator tower of its own seed, height and footprint, optionally on raised sidewalk slabs (curbs). |
| [ForestGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/ForestGenerator.js) | Carpets a TerrainGenerator with trees in a single instanced draw call. |
| [TerrainGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/TerrainGenerator.js) | Bakes a procedural mountain range into a single mesh, returned in a THREE.Group. |
| [TreeGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/generators/TreeGenerator.js) | Grows a procedural tree skeleton — trunk, branches and twigs, each swept as a tapered tube — and bakes it into one indexed BufferGeometry (position and normal only), ready to instance into a forest. |

## Geometries

| File | What it is |
|---|---|
| [BoxLineGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/geometries/BoxLineGeometry.js) | A special type of box geometry intended for LineSegments. |
| [ConvexGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/geometries/ConvexGeometry.js) | This class can be used to generate a convex hull for a given array of 3D points. |
| [DecalGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/geometries/DecalGeometry.js) | This class can be used to create a decal mesh that serves different kinds of purposes e.g. adding unique details to models, performing dynamic visual environmental changes or covering seams. |
| [LoftGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/geometries/LoftGeometry.js) | This class can be used to generate a geometry by lofting (skinning) a surface through a series of cross sections. |
| [ParametricFunctions.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/geometries/ParametricFunctions.js) | A parametric function representing the Klein bottle. |
| [ParametricGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/geometries/ParametricGeometry.js) | This class can be used to generate a geometry based on a parametric surface. |
| [RoundedBoxGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/geometries/RoundedBoxGeometry.js) | A special type of box geometry with rounded corners and edges. |
| [TeapotGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/geometries/TeapotGeometry.js) | Tessellates the famous Utah teapot database by Martin Newell into triangles. |
| [TextGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/geometries/TextGeometry.js) | A class for generating text as a single geometry. |

## Gpgpu

| File | What it is |
|---|---|
| [BitonicSort.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/gpgpu/BitonicSort.js) | Constructs a Bitonic Sort helper class. |
| [CountingSort.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/gpgpu/CountingSort.js) | A reusable GPU counting sort. |
| [PrefixSum.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/gpgpu/PrefixSum.js) | A reusable GPU Prefix Sum which runs the most optimal prefix sum algorithm for the target device. |

## Helpers

| File | What it is |
|---|---|
| [AnimationPathHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/AnimationPathHelper.js) | Visualizes the motion path of an animated object based on position keyframes from an AnimationClip. |
| [LightProbeGridHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/LightProbeGridHelper.js) | Visualizes a LightProbeGrid by rendering a sphere at each probe position, shaded with the probe's L2 spherical harmonics. |
| [LightProbeGridHelperWebGL.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/LightProbeGridHelperWebGL.js) | Visualizes an LightProbeGridWebGL by rendering a sphere at each probe position, shaded with the probe's L2 spherical harmonics. |
| [LightProbeHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/LightProbeHelper.js) | This helper no longer renders anything. |
| [LightProbeHelperGPU.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/LightProbeHelperGPU.js) | This helper no longer renders anything. |
| [OctreeHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/OctreeHelper.js) | A helper for visualizing an Octree. |
| [PositionalAudioHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/PositionalAudioHelper.js) | This helper displays the directional cone of a positional audio. |
| [RapierHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/RapierHelper.js) | This class displays all Rapier Colliders in outline. |
| [RectAreaLightHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/RectAreaLightHelper.js) | Creates a visual aid for rect area lights. |
| [TextureHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/TextureHelper.js) | A helper that can be used to display any type of texture for debugging purposes. |
| [TextureHelperGPU.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/TextureHelperGPU.js) | A helper that can be used to display any type of texture for debugging purposes. |
| [VertexNormalsHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/VertexNormalsHelper.js) | Visualizes an object's vertex normals. |
| [VertexTangentsHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/VertexTangentsHelper.js) | Visualizes an object's vertex tangents. |
| [ViewHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/helpers/ViewHelper.js) | A special type of helper that visualizes the camera's transformation in a small viewport area as an axes helper. |

## Inspector

| File | What it is |
|---|---|
| [Extension.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/Extension.js) | Extension |
| [Inspector.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/Inspector.js) | Inspector, getItem, setItem |
| [RendererInspector.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/RendererInspector.js) | RendererInspector |
| [Storage.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/Storage.js) | getItem, setItem |

## Inspector/extensions/color-grading

| File | What it is |
|---|---|
| [ColorGrading.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/ColorGrading.js) | ColorGrading |
| [ColorWheel.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/ColorWheel.js) | ColorWheel.js - DaVinci Resolve style interactive Color Wheel control widget |
| [CurveEditor.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/CurveEditor.js) | CurveEditor |
| [LUT3DStyle.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/LUT3DStyle.js) | LUT3DStyle.js - Unified CSS stylesheet module for 3D LUT Generator extension |
| [LUTMath.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/LUTMath.js) | evaluateSpline, rgbToHsv, hsvToRgb, sample3DLUT, applyColorTransform, generate3DLUTData, exportCubeFormat, parseCubeFormat, exportLUTCanvas, createDefaultParams, LUT_PRESETS |

## Inspector/extensions/color-grading/modules

| File | What it is |
|---|---|
| [BrightnessModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/BrightnessModule.js) | BrightnessModule |
| [ColorWheelModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/ColorWheelModule.js) | ColorWheelModule |
| [ContrastModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/ContrastModule.js) | ContrastModule |
| [CurvesModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/CurvesModule.js) | CurvesModule |
| [ExposureHueModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/ExposureHueModule.js) | ExposureHueModule |
| [ExposureModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/ExposureModule.js) | ExposureModule |
| [HueModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/HueModule.js) | HueModule |
| [ImportedCubeModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/ImportedCubeModule.js) | ImportedCubeModule |
| [Module.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/Module.js) | Module.js - Base class for LUT 3D Generator Card Modules |
| [OutputModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/OutputModule.js) | OutputModule |
| [RendererModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/RendererModule.js) | RendererModule |
| [SaturationModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/SaturationModule.js) | SaturationModule |
| [SatVibranceModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/SatVibranceModule.js) | SatVibranceModule |
| [VibranceModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/VibranceModule.js) | VibranceModule |
| [WhiteBalanceModule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/color-grading/modules/WhiteBalanceModule.js) | WhiteBalanceModule |

## Inspector/extensions/tsl-graph

| File | What it is |
|---|---|
| [TSLGraphEditor.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/tsl-graph/TSLGraphEditor.js) | TSLGraphEditor |
| [TSLGraphLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/extensions/tsl-graph/TSLGraphLoader.js) | TSLGraphLoader |

## Inspector/tabs

| File | What it is |
|---|---|
| [Console.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/tabs/Console.js) | Console |
| [Memory.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/tabs/Memory.js) | Memory |
| [Parameters.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/tabs/Parameters.js) | Parameters |
| [Performance.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/tabs/Performance.js) | Performance |
| [Settings.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/tabs/Settings.js) | Settings |
| [Timeline.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/tabs/Timeline.js) | Timeline |
| [Viewer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/tabs/Viewer.js) | Viewer |

## Inspector/ui

| File | What it is |
|---|---|
| [Graph.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/ui/Graph.js) | Graph |
| [Item.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/ui/Item.js) | Item |
| [List.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/ui/List.js) | List |
| [Profiler.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/ui/Profiler.js) | Profiler |
| [Style.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/ui/Style.js) | Style |
| [Tab.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/ui/Tab.js) | Tab class |
| [utils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/ui/utils.js) | createValueSpan, setText, getText, splitPath, splitCamelCase, formatBytes, showTooltip, hideTooltip, info |
| [Values.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/inspector/ui/Values.js) | Value, ValueNumber, ValueString, ValueCheckbox, ValueSlider, ValueSelect, ValueColor, ValueButton |

## Interaction

| File | What it is |
|---|---|
| [InteractionManager.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/interaction/InteractionManager.js) | Manages interaction for 3D objects independently of the scene graph. |

## Interactive

| File | What it is |
|---|---|
| [HTMLMesh.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/interactive/HTMLMesh.js) | This class can be used to render a DOM element onto a canvas and use it as a texture for a plane mesh. |
| [InteractiveGroup.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/interactive/InteractiveGroup.js) | This class can be used to group 3D objects in an interactive group. |
| [SelectionBox.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/interactive/SelectionBox.js) | This class can be used to select 3D objects in a scene with a selection box. |
| [SelectionHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/interactive/SelectionHelper.js) | A helper for SelectionBox. |

## Lighting

| File | What it is |
|---|---|
| [ClusteredLighting.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/ClusteredLighting.js) | A custom lighting implementation based on Forward+ Clustered Shading that overwrites the default lighting system in WebGPURenderer. |
| [DynamicLighting.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/DynamicLighting.js) | A custom lighting implementation that batches supported analytic lights into uniform arrays so light count changes do not recompile materials. |
| [LightMapper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/LightMapper.js) | Bakes indirect diffuse irradiance into a light map. |
| [LightProbeGrid.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/LightProbeGrid.js) | A 3D grid of L2 Spherical Harmonic irradiance probes that provides position-dependent diffuse global illumination. |
| [LightProbeGridUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/LightProbeGridUtils.js) | Replaces every visible, shadow-casting SunLight in the scene with a directional light fitted to the shadow casters. |
| [LightProbeGridVoxelBaker.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/LightProbeGridVoxelBaker.js) | Voxel-traced L2 Spherical Harmonic baker that populates a LightProbeGrid. |
| [LightProbeGridWebGL.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/LightProbeGridWebGL.js) | A 3D grid of L2 Spherical Harmonic irradiance probes that provides position-dependent diffuse global illumination. |
| [RayTracedRadiosity.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/RayTracedRadiosity.js) | Approximates diffuse global illumination with ray traced radiosity, as a source of irradiance for LightMapper. |

## Lighting/vxgi

| File | What it is |
|---|---|
| [VXGIConeTracer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/vxgi/VXGIConeTracer.js) | Emits the intersection of a ray with the bounds of the given volume. |
| [VXGINode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/vxgi/VXGINode.js) | Post processing node for voxel based global illumination. |
| [VXGISceneCollector.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/vxgi/VXGISceneCollector.js) | Number of floats per triangle record: three positions (vec4 each, w unused), albedo (rgb + side flag) and emissive (rgb + unused). |
| [VXGIVolume.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lighting/vxgi/VXGIVolume.js) | Holds the voxel representation of a scene for VXGINode: an anisotropic opacity mip chain, a direct radiance volume and a radiance volume with cached bounces. |

## Lights

| File | What it is |
|---|---|
| [LightProbeGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lights/LightProbeGenerator.js) | Utility class for creating instances of LightProbe. |
| [RectAreaLightTexturesLib.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lights/RectAreaLightTexturesLib.js) | Texture library for RectAreaLight. |
| [RectAreaLightUniformsLib.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lights/RectAreaLightUniformsLib.js) | This class is only relevant when using RectAreaLight with WebGLRenderer. |
| [SunLight.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lights/SunLight.js) | A sun-like light that gets emitted in a specific direction, with rays that are all parallel, and casts Cascaded Shadow Maps (CSM) via SunLightShadow, suited for lighting large scenes. |
| [SunLightNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lights/SunLightNode.js) | Module for representing sun lights as nodes. |
| [SunLightShadow.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lights/SunLightShadow.js) | Represents the shadow configuration of SunLight, using two cascaded shadow maps (CSM). |
| [SunShadowNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lights/SunShadowNode.js) | Represents the cascaded shadow map of a SunLight. |

## Lines

| File | What it is |
|---|---|
| [Line2.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/Line2.js) | A polyline drawn between vertices. |
| [LineGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/LineGeometry.js) | A chain of vertices, forming a polyline. |
| [LineMaterial.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/LineMaterial.js) | A material for drawing wireframe-style geometries. |
| [LineSegments2.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/LineSegments2.js) | A series of lines drawn between pairs of vertices. |
| [LineSegmentsGeometry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/LineSegmentsGeometry.js) | A series of vertex pairs, forming line segments. |
| [Wireframe.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/Wireframe.js) | A class for creating wireframes based on wide lines. |
| [WireframeGeometry2.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/WireframeGeometry2.js) | A special type of line segments geometry intended for wireframe rendering. |

## Lines/webgpu

| File | What it is |
|---|---|
| [Line2.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/webgpu/Line2.js) | A polyline drawn between vertices. |
| [LineSegments2.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/webgpu/LineSegments2.js) | A series of lines drawn between pairs of vertices. |
| [Wireframe.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/lines/webgpu/Wireframe.js) | A class for creating wireframes based on wide lines. |

## Loaders

| File | What it is |
|---|---|
| [3DMLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/3DMLoader.js) | A loader for Rhinoceros 3D files and objects. |
| [3MFLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/3MFLoader.js) | A loader for the 3D Manufacturing Format (3MF) format. |
| [AMFLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/AMFLoader.js) | A loader for the AMF format. |
| [BVHLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/BVHLoader.js) | A loader for the BVH format. |
| [ColladaLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/ColladaLoader.js) | A loader for the Collada format. |
| [DDSLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/DDSLoader.js) | A loader for the S3TC texture compression format. |
| [DRACOLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/DRACOLoader.js) | A loader for the Draco format. |
| [EXRLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/EXRLoader.js) | A loader for the OpenEXR texture format. |
| [FBXLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/FBXLoader.js) | A loader for the FBX format. |
| [FontLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/FontLoader.js) | A loader for loading fonts. |
| [GaussianSplatPLYLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/GaussianSplatPLYLoader.js) | A loader for Gaussian splat PLY files, e.g. as exported by the original GraphDECO/INRIA 3D Gaussian Splatting implementation. |
| [GCodeLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/GCodeLoader.js) | A loader for the GCode format. |
| [GLTFGaussianSplatLoaderExtension.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/GLTFGaussianSplatLoaderExtension.js) | A glTF loader plugin for KHR_gaussian_splatting. |
| [GLTFLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/GLTFLoader.js) | A loader for the glTF 2.0 format. |
| [HDRCubeTextureLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/HDRCubeTextureLoader.js) | A loader for loading HDR cube textures. |
| [HDRLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/HDRLoader.js) | A loader for the RGBE HDR texture format. |
| [IESLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/IESLoader.js) | A loader for the IES format. |
| [JXLLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/JXLLoader.js) | Loads HDR JPEG XL images using the browser's native decoder. |
| [KMZLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/KMZLoader.js) | A loader for the KMZ format. |
| [KSPLATLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/KSPLATLoader.js) | A loader for GaussianSplats3D .ksplat files. |
| [KTX2Loader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/KTX2Loader.js) | A loader for KTX 2.0 GPU Texture containers. |
| [KTXLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/KTXLoader.js) | A loader for the KTX texture compression format. |
| [LDrawLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/LDrawLoader.js) | A loader for the LDraw format. |
| [LUT3dlLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/LUT3dlLoader.js) | A loader for the 3DL LUT format. |
| [LUTCubeLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/LUTCubeLoader.js) | A loader for the Cube LUT format. |
| [LUTImageLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/LUTImageLoader.js) | A loader for loading LUT images. |
| [LWOLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/LWOLoader.js) | A loader for the LWO format. |
| [MaterialXLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/MaterialXLoader.js) | A loader for the MaterialX format. |
| [MD2Loader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/MD2Loader.js) | A loader for the MD2 format. |
| [MDDLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/MDDLoader.js) | A loader for the MDD format. |
| [MTLLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/MTLLoader.js) | A loader for the MTL format. |
| [NRRDLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/NRRDLoader.js) | A loader for the NRRD format. |
| [OBJLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/OBJLoader.js) | A loader for the OBJ format. |
| [PCDLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/PCDLoader.js) | A loader for the Point Cloud Data (PCD) format. |
| [PDBLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/PDBLoader.js) | A loader for the PDB format. |
| [PLYLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/PLYLoader.js) | A loader for PLY the PLY format (known as the Polygon File Format or the Stanford Triangle Format). |
| [PVRLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/PVRLoader.js) | A loader for the PVRTC texture compression format. |
| [RGBELoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/RGBELoader.js) | RGBELoader |
| [SPLATLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/SPLATLoader.js) | A loader for standard fixed-width Gaussian splat .splat files. |
| [SPZLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/SPZLoader.js) | A loader for compressed Gaussian splat .spz files. |
| [STLLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/STLLoader.js) | A loader for the STL format, as created by Solidworks and other CAD programs. |
| [SVGLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/SVGLoader.js) | A loader for the SVG format. |
| [TDSLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/TDSLoader.js) | A loader for the 3DS format, based on lib3ds. |
| [TGALoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/TGALoader.js) | A loader for the TGA texture format. |
| [TIFFLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/TIFFLoader.js) | A loader for the TIFF texture format. |
| [TTFLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/TTFLoader.js) | A loader for the TTF format. |
| [UltraHDRLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/UltraHDRLoader.js) | A loader for the Ultra HDR Image Format. |
| [USDLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/USDLoader.js) | A loader for the USD format (USD, USDA, USDC, USDZ). |
| [USDZLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/USDZLoader.js) | USDZLoader |
| [VOXLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/VOXLoader.js) | A loader for the VOX format. |
| [VRMLLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/VRMLLoader.js) | A loader for the VRML format. |
| [VTKLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/VTKLoader.js) | A loader for the VTK format. |
| [XYZLoader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/XYZLoader.js) | A loader for the XYZ format. |

## Loaders/collada

| File | What it is |
|---|---|
| [ColladaComposer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/collada/ColladaComposer.js) | ColladaComposer converts parsed library data into Three.js objects. |
| [ColladaParser.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/collada/ColladaParser.js) | ColladaParser handles XML parsing and converts Collada XML to intermediate data structures. |

## Loaders/lwo

| File | What it is |
|---|---|
| [IFFParser.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/lwo/IFFParser.js) | IFFParser |
| [LWO2Parser.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/lwo/LWO2Parser.js) | LWO2Parser |
| [LWO3Parser.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/lwo/LWO3Parser.js) | LWO3Parser |

## Loaders/materialx/compile

| File | What it is |
|---|---|
| [MaterialXCompileRegistry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/compile/MaterialXCompileRegistry.js) | createMaterialXCompileRegistry, compileNodeFromRegistry |

## Loaders/materialx

| File | What it is |
|---|---|
| [MaterialXArchive.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXArchive.js) | isZipBuffer, readMtlxArchive, createArchiveResolver |
| [MaterialXDocument.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXDocument.js) | MaterialXDocument |
| [MaterialXHextile.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXHextile.js) | mxHextileComputeBlendWeights, mxHextileCoord |
| [MaterialXInterfaceValidation.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXInterfaceValidation.js) | createStrictInterfaceValidator |
| [MaterialXLog.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXLog.js) | MaterialXLogCodes, MaterialXLog |
| [MaterialXNodeDefs.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXNodeDefs.js) | Returns the names of the stdlib nodedefs that implement a node category. |
| [MaterialXNodeInterfaceRegistry.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXNodeInterfaceRegistry.js) | registryData |
| [MaterialXNodeLibrary.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXNodeLibrary.js) | MtlXLibrary |
| [MaterialXSurfaceMappings.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXSurfaceMappings.js) | MaterialXSurfaceMappings, surfaceMapperRegistry, getSurfaceMapper, getSupportedSurfaceCategories, applyStandardSurface, applyGltfPbrSurface, applyOpenPbrSurface, applyDisplacement, applySurfaceUnlit, mappedStandardSurfaceInputs, mappedGltfPbrInputs, mappedOpenPbrInputs |
| [MaterialXUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/MaterialXUtils.js) | getComponentCountForType, isBooleanNode, normalizeSpaceName, resolveTextureAddressMode, TEXTURE_ADDRESS_MODE_WRAPPING, toBooleanNode, toVec3Channels |

## Loaders/materialx/parse

| File | What it is |
|---|---|
| [MaterialXParser.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/materialx/parse/MaterialXParser.js) | parseMaterialXNodeTree, parseMaterialXText |

## Loaders/usd

| File | What it is |
|---|---|
| [USDAParser.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/usd/USDAParser.js) | USDAParser |
| [USDComposer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/usd/USDComposer.js) | USDComposer handles scene composition from parsed USD data. |
| [USDCParser.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/loaders/usd/USDCParser.js) | USDCParser |

## Materials

| File | What it is |
|---|---|
| [LDrawConditionalLineMaterial.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/materials/LDrawConditionalLineMaterial.js) | A special line material for meshes loaded via LDrawLoader. |
| [LDrawConditionalLineNodeMaterial.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/materials/LDrawConditionalLineNodeMaterial.js) | A special line material for meshes loaded via LDrawLoader. |
| [WoodNodeMaterial.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/materials/WoodNodeMaterial.js) | Procedural wood material using TSL (Three.js Shading Language). |

## Math

| File | What it is |
|---|---|
| [Capsule.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/Capsule.js) | A capsule is essentially a cylinder with hemispherical caps at both ends. |
| [ColorConverter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/ColorConverter.js) | A utility class with helper functions for color conversion. |
| [ColorSpaces.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/ColorSpaces.js) | *************************************************************************** Display P3 definitions |
| [ConvexHull.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/ConvexHull.js) | Can be used to compute the convex hull in 3D space for a given set of points. |
| [Halton.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/Halton.js) | Returns an element of the Halton low-discrepancy sequence: the radical inverse of an index in a base. |
| [ImprovedNoise.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/ImprovedNoise.js) | A utility class providing a 3D noise function. |
| [Lut.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/Lut.js) | Represents a lookup table for colormaps. |
| [MeshSurfaceSampler.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/MeshSurfaceSampler.js) | Utility class for sampling weighted random points on the surface of a mesh. |
| [OBB.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/OBB.js) | Represents an oriented bounding box (OBB) in 3D space. |
| [Octree.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/Octree.js) | An octree is a hierarchical tree data structure used to partition a three-dimensional space by recursively subdividing it into eight octants. |
| [SimplexNoise.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/math/SimplexNoise.js) | A utility class providing noise functions. |

## Misc

| File | What it is |
|---|---|
| [ConvexObjectBreaker.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/ConvexObjectBreaker.js) | This class can be used to subdivide a convex Geometry object into pieces. |
| [GPUComputationRenderer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/GPUComputationRenderer.js) | GPUComputationRenderer, based on SimulationRenderer by @zz85. |
| [Gyroscope.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/Gyroscope.js) | A special type of 3D object that takes a position from the scene graph hierarchy but uses its local rotation as world rotation. |
| [LoadingScreen.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/LoadingScreen.js) | A loading screen for the startup of an app. |
| [MD2Character.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/MD2Character.js) | This class represents a management component for animated MD2 character assets. |
| [MD2CharacterComplex.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/MD2CharacterComplex.js) | This class represents a management component for animated MD2 character assets. |
| [MorphAnimMesh.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/MorphAnimMesh.js) | A special type of an animated mesh with a simple interface for animation playback. |
| [MorphBlendMesh.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/MorphBlendMesh.js) | A special type of an animated mesh with a more advanced interface for animation playback. |
| [ProgressiveLightMapGPU.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/ProgressiveLightMapGPU.js) | Progressive Light Map Accumulator, by zalo. |
| [RollerCoaster.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/RollerCoaster.js) | A procedural roller coaster geometry. |
| [Sculptor.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/Sculptor.js) | Sculpts triangle meshes with adaptive topology. |
| [SculptorMesh.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/SculptorMesh.js) | SculptorMesh |
| [SculptorTools.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/SculptorTools.js) | subdivisionPass, decimationPass, getFrontVertices, areaNormal, areaCenter, toolBrush, toolFlatten, toolInflate, toolSmooth, toolPinch, toolCrease, toolDrag |
| [SculptorUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/SculptorUtils.js) | TRI_INDEX, MAX_FLAG, getMemory, replaceElement, removeElement, tidy, sqrDist, intersectionRayTriangle, triangleInsideSphere, falloff |
| [TileCreasedNormalsPlugin.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/TileCreasedNormalsPlugin.js) | A plugin for 3d-tiles-renderer that computes creased vertex normals for the geometry of each loaded tile: smooth normals everywhere except where faces meet at an angle greater than the crease angle. |
| [TubePainter.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/TubePainter.js) | TubePainter |
| [Volume.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/Volume.js) | This class had been written to handle the output of the NRRDLoader. |
| [VolumeSlice.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/misc/VolumeSlice.js) | This class has been made to hold a slice of a volume data. |

## Modifiers

| File | What it is |
|---|---|
| [CurveModifier.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/modifiers/CurveModifier.js) | A modifier for making meshes bend around curves. |
| [CurveModifierGPU.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/modifiers/CurveModifierGPU.js) | A modifier for making meshes bend around curves. |
| [EdgeSplitModifier.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/modifiers/EdgeSplitModifier.js) | The modifier can be used to split faces at sharp edges. |
| [SimplifyModifier.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/modifiers/SimplifyModifier.js) | This class can be used to modify a geometry by simplifying it. |
| [TessellateModifier.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/modifiers/TessellateModifier.js) | This class can be used to modify a geometry by breaking its edges if they are longer than maximum length. |

## Objects

| File | What it is |
|---|---|
| [GaussianSplat.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/GaussianSplat.js) | A minimal renderer for 3D Gaussian splat geometry. |
| [GroundedSkybox.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/GroundedSkybox.js) | A ground-projected skybox. |
| [Impostor.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/Impostor.js) | A card drawing the views of an ImpostorAtlas: it turns about its y axis toward the camera and tilts with the elevation of the view, in any pipeline of the renderer, alone or as a level of a LOD. |
| [Lensflare.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/Lensflare.js) | Creates a simulated lens flare that tracks a light. |
| [LensflareMesh.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/LensflareMesh.js) | Creates a simulated lens flare that tracks a light. |
| [MarchingCubes.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/MarchingCubes.js) | A marching cubes implementation. |
| [Reflector.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/Reflector.js) | Can be used to create a flat, reflective surface like a mirror. |
| [ShadowMesh.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/ShadowMesh.js) | A Shadow Mesh that follows a shadow-casting mesh in the scene, but is confined to a single plane. |
| [Sky.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/Sky.js) | Represents a skydome for scene backgrounds. |
| [SkyMesh.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/SkyMesh.js) | Represents a skydome for scene backgrounds. |
| [Water.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/Water.js) | A basic flat, reflective water effect. |
| [Water2Mesh.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/Water2Mesh.js) | An advanced water effect that supports reflections, refractions and flow maps. |
| [WaterMesh.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/objects/WaterMesh.js) | A basic flat, reflective water effect. |

## Offscreen

| File | What it is |
|---|---|
| [jank.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/offscreen/jank.js) | initJank |
| [offscreen.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/offscreen/offscreen.js) |  |
| [scene.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/offscreen/scene.js) | init |

## Physics

| File | What it is |
|---|---|
| [AmmoPhysics.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/physics/AmmoPhysics.js) | AmmoPhysics |
| [JoltPhysics.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/physics/JoltPhysics.js) | JoltPhysics |
| [RapierPhysics.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/physics/RapierPhysics.js) | RapierPhysics |

## Pipelines

| File | What it is |
|---|---|
| [MeshletDrawingPipeline.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/pipelines/MeshletDrawingPipeline.js) | A GPU-driven drawing pipeline that renders compatible meshes as meshlets. |
| [VisibilityBufferDrawingPipeline.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/pipelines/VisibilityBufferDrawingPipeline.js) | A meshlet drawing pipeline with a hybrid rasterizer. |

## Postprocessing

| File | What it is |
|---|---|
| [AfterimagePass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/AfterimagePass.js) | Pass for a basic after image effect. |
| [BloomPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/BloomPass.js) | A pass for a basic Bloom effect. |
| [BokehPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/BokehPass.js) | Pass for creating depth of field (DOF) effect. |
| [ClearPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/ClearPass.js) | This class can be used to force a clear operation for the current read or default framebuffer (when rendering to screen). |
| [CubeTexturePass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/CubeTexturePass.js) | This pass can be used to render a cube texture over the entire screen. |
| [DotScreenPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/DotScreenPass.js) | Pass for creating a dot-screen effect. |
| [EffectComposer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/EffectComposer.js) | Used to implement post-processing effects in three.js. |
| [FilmPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/FilmPass.js) | This pass can be used to create a film grain effect. |
| [FXAAPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/FXAAPass.js) | A pass for applying FXAA. |
| [GlitchPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/GlitchPass.js) | Pass for creating a glitch effect. |
| [HalftonePass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/HalftonePass.js) | Pass for creating a RGB halftone effect. |
| [LUTPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/LUTPass.js) | Pass for color grading via lookup tables. |
| [MaskPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/MaskPass.js) | This pass can be used to define a mask during post processing. |
| [OutlinePass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/OutlinePass.js) | A pass for rendering outlines around selected objects. |
| [OutputPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/OutputPass.js) | This pass is responsible for including tone mapping and color space conversion into your pass chain. |
| [Pass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/Pass.js) | Abstract base class for all post processing passes. |
| [RenderPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/RenderPass.js) | This class represents a render pass. |
| [RenderPixelatedPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/RenderPixelatedPass.js) | A special type of render pass that produces a pixelated beauty pass. |
| [RenderTransitionPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/RenderTransitionPass.js) | A special type of render pass for implementing transition effects. |
| [ShaderPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/ShaderPass.js) | This pass can be used to create a post processing effect with a raw GLSL shader object. |
| [SMAAPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/SMAAPass.js) | A pass for applying SMAA. |
| [SSAARenderPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/SSAARenderPass.js) | Supersample Anti-Aliasing Render Pass. |
| [TexturePass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/TexturePass.js) | This pass can be used to render a texture over the entire screen. |
| [UnrealBloomPass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/postprocessing/UnrealBloomPass.js) | This pass is inspired by the bloom pass of Unreal Engine. |

## Renderers

| File | What it is |
|---|---|
| [CSS2DRenderer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/renderers/CSS2DRenderer.js) | This renderer is a simplified version of CSS3DRenderer. |
| [CSS3DRenderer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/renderers/CSS3DRenderer.js) | This renderer can be used to apply hierarchical 3D transformations to DOM elements via the CSS3 transform property. |
| [Projector.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/renderers/Projector.js) | This class can project a given scene in 3D space into a 2D representation used for rendering with a 2D API. |
| [SVGRenderer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/renderers/SVGRenderer.js) | This renderer an be used to render geometric data using SVG. |

## Shaders

| File | What it is |
|---|---|
| [AfterimageShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/AfterimageShader.js) | Inspired by Three.js FBO motion trails. |
| [BleachBypassShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/BleachBypassShader.js) | Bleach bypass shader [http://en.wikipedia.org/wiki/Bleach_bypass] based on Nvidia Shader library. |
| [BokehShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/BokehShader.js) | Depth-of-field shader with bokeh ported from GLSL shader by Martins Upitis. |
| [BokehShader2.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/BokehShader2.js) | Depth-of-field shader with bokeh ported from GLSL shader by Martins Upitis). |
| [BrightnessContrastShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/BrightnessContrastShader.js) | Brightness and contrast adjustment . |
| [ColorCorrectionShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/ColorCorrectionShader.js) | Color correction shader. |
| [ColorifyShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/ColorifyShader.js) | Colorify shader. |
| [ConvolutionShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/ConvolutionShader.js) | Convolution shader ported from o3d sample to WebGL / GLSL. |
| [CopyShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/CopyShader.js) | Full-screen copy shader pass. |
| [DigitalGlitch.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/DigitalGlitch.js) | Digital glitch shader. |
| [DotScreenShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/DotScreenShader.js) | Dot screen shader based on glfx.js sepia shader. |
| [FilmShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/FilmShader.js) | Film grain shader that adds animated noise to the image, with an optional grayscale conversion. |
| [FocusShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/FocusShader.js) | Focus shader based on PaintEffect postprocess from ro.me. |
| [FXAAShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/FXAAShader.js) | FXAA algorithm from NVIDIA, C# implementation by Jasper Flick, GLSL port by Dave Hoskins. |
| [HalftoneShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/HalftoneShader.js) | RGB Halftone shader. |
| [HorizontalBlurShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/HorizontalBlurShader.js) | Two pass Gaussian blur filter (horizontal and vertical blur shaders). |
| [HorizontalTiltShiftShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/HorizontalTiltShiftShader.js) | Simple fake tilt-shift effect, modulating two pass Gaussian blur (see above) by vertical position. |
| [HueSaturationShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/HueSaturationShader.js) | Hue and saturation adjustment, . |
| [KaleidoShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/KaleidoShader.js) | Kaleidoscope Shader. |
| [LuminosityHighPassShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/LuminosityHighPassShader.js) | Luminosity high pass shader. |
| [LuminosityShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/LuminosityShader.js) | Luminosity shader. |
| [MirrorShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/MirrorShader.js) | Copies half the input to the other half. |
| [OutputShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/OutputShader.js) | Performs tone mapping and color space conversion for FX workflows. |
| [RGBShiftShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/RGBShiftShader.js) | RGB Shift Shader Shifts red and blue channels from center in opposite directions Ported from https://web.archive.org/web/20090820185047/http://kriss.cx/tom/2009/05/rgb-shift/ by Tom Butterworth / https://web.archive.org/web/200908 |
| [SepiaShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/SepiaShader.js) | Sepia tone shader based on glfx.js sepia shader. |
| [SMAAShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/SMAAShader.js) | SMAA Edges shader. |
| [SobelOperatorShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/SobelOperatorShader.js) | Sobel Edge Detection (see ). |
| [TechnicolorShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/TechnicolorShader.js) | Simulates the look of the two-strip technicolor process popular in early 20th century films. |
| [ToonShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/ToonShader.js) | Toon1 shader. |
| [TriangleBlurShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/TriangleBlurShader.js) | Triangle blur shader based on glfx.js triangle blur shader. |
| [VelocityShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/VelocityShader.js) | Mesh velocity shader by @bhouston. |
| [VerticalBlurShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/VerticalBlurShader.js) | Two pass Gaussian blur filter (horizontal and vertical blur shaders) - see |
| [VerticalTiltShiftShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/VerticalTiltShiftShader.js) | Simple fake tilt-shift effect, modulating two pass Gaussian blur (see above) by vertical position |
| [VignetteShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/VignetteShader.js) | Based on PaintEffect postprocess from ro.me. |
| [VolumeShader.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/shaders/VolumeShader.js) | Shaders to render 3D volumes using raycasting. |

## Textures

| File | What it is |
|---|---|
| [FlakesTexture.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/textures/FlakesTexture.js) | Utility class for generating a flakes texture image. |

## Transpiler

| File | What it is |
|---|---|
| [AST.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/transpiler/AST.js) | ASTNode, Comment, Program, VariableDeclaration, Uniform, Varying, FunctionParameter, FunctionDeclaration, Expression, Ternary, Operator, Unary |
| [GLSLDecoder.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/transpiler/GLSLDecoder.js) | GLSLDecoder |
| [Linker.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/transpiler/Linker.js) | Linker |
| [ShaderToyDecoder.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/transpiler/ShaderToyDecoder.js) | ShaderToyDecoder |
| [Transpiler.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/transpiler/Transpiler.js) | A class that transpiles shader code from one language into another. |
| [TranspilerUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/transpiler/TranspilerUtils.js) | isExpression, isPrimitive, isBuiltinType, toFloatType |
| [TSLEncoder.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/transpiler/TSLEncoder.js) | TSLEncoder |
| [WGSLEncoder.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/transpiler/WGSLEncoder.js) | WGSLEncoder |

## Tsl/display

| File | What it is |
|---|---|
| [AfterImageNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/AfterImageNode.js) | Post processing node for creating an after image effect. |
| [AnaglyphPassNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/AnaglyphPassNode.js) | A render pass node that creates an anaglyph effect using physically-correct off-axis stereo projection. |
| [BilateralBlurNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/BilateralBlurNode.js) | Post processing node for creating a bilateral blur effect. |
| [BleachBypass.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/BleachBypass.js) | Applies a bleach bypass effect to the given color node. |
| [BloomNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/BloomNode.js) | Post processing node for creating a bloom effect. |
| [boxBlur.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/boxBlur.js) | Applies a box blur effect to the given texture node. |
| [ChromaticAberrationNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/ChromaticAberrationNode.js) | Post processing node for applying chromatic aberration effect. |
| [CRT.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/CRT.js) | Creates barrel-distorted UV coordinates. |
| [DenoiseNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/DenoiseNode.js) | Denoises the noisy output of a screen-space effect, e.g. |
| [depthAwareBlend.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/depthAwareBlend.js) | Performs a depth-aware blend between a base scene and a secondary effect (like godrays). |
| [depthAwareBlur.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/depthAwareBlur.js) | Applies one pass of a separable, depth-aware (bilateral) blur to a screen-space signal. |
| [DepthOfFieldNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/DepthOfFieldNode.js) | Post processing node for creating depth of field (DOF) effect. |
| [DotScreenNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/DotScreenNode.js) | Post processing node for creating dot-screen effect. |
| [FilmNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/FilmNode.js) | Post processing node for creating a film grain effect. |
| [FSR1Node.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/FSR1Node.js) | Post processing node for applying AMD FidelityFX Super Resolution 1 (FSR 1). |
| [FXAANode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/FXAANode.js) | Post processing node for applying FXAA. |
| [GaussianBlurNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/GaussianBlurNode.js) | Post processing node for creating a gaussian blur effect. |
| [GodraysNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/GodraysNode.js) | Post-Processing node for apply Screen-space raymarched godrays to a scene. |
| [GTAONode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/GTAONode.js) | Post processing node for applying Ground Truth Ambient Occlusion (GTAO) to a scene. |
| [hashBlur.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/hashBlur.js) | Applies a hash blur effect to the given texture node. |
| [lensDirt.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/lensDirt.js) | Applies a lens dirt effect. |
| [LensflareNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/LensflareNode.js) | Post processing node for adding a bloom-based lens flare effect. |
| [Lut3DNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/Lut3DNode.js) | A post processing node for color grading via lookup tables. |
| [MotionBlur.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/MotionBlur.js) | Applies a motion blur effect to the given input node. |
| [OITPassNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/OITPassNode.js) | A render pass node that renders the scene with Order-Independent Transparency based on the Weighted Blended OIT technique by McGuire and Bavoil. |
| [OutlineNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/OutlineNode.js) | Post processing node for rendering outlines around selected objects. |
| [ParallaxBarrierPassNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/ParallaxBarrierPassNode.js) | A render pass node that creates a parallax barrier effect. |
| [PixelationPassNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/PixelationPassNode.js) | A special render pass node that renders the scene with a pixelation effect, creating a visual presentation similar to that of a 2D pixel art game. |
| [radialBlur.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/radialBlur.js) | This TSL function blurs an image in a circular pattern, radiating from a configurable center point in screen space. |
| [RecurrentDenoiseNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/RecurrentDenoiseNode.js) | Post processing node for denoising temporally-accumulated screen-space effects such as SSGI (ambient occlusion / indirect diffuse) and SSR (specular reflections). |
| [ReprojectedBeautyNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/ReprojectedBeautyNode.js) | Reprojects the beauty of the previous frame into the current one, so screen-space effects like SSR or SSGI can trace it before the beauty of the current frame is rendered. |
| [RetroPassNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/RetroPassNode.js) | A post-processing pass that applies a retro PS1-style effect to the scene. |
| [RGBShiftNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/RGBShiftNode.js) | Post processing node for shifting/splitting RGB color channels. |
| [Sepia.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/Sepia.js) | Applies a sepia effect to the given color node. |
| [Shape.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/Shape.js) | Returns a radial gradient from center (white) to edges (black). |
| [SharpenNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/SharpenNode.js) | Post processing node for contrast-adaptive sharpening (RCAS). |
| [SMAANode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/SMAANode.js) | Post processing node for applying SMAA. |
| [SobelOperatorNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/SobelOperatorNode.js) | Post processing node for detecting edges with a sobel filter. |
| [SSAAPassNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/SSAAPassNode.js) | A special render pass node that renders the scene with SSAA (Supersampling Anti-Aliasing). |
| [SSAONode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/SSAONode.js) | Post processing node for a fast, screen-space ambient occlusion (SSAO). |
| [SSGINode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/SSGINode.js) | Post processing node for applying Screen Space Global Illumination (SSGI) to a scene. |
| [SSRNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/SSRNode.js) | Post processing node for computing screen space reflections (SSR). |
| [SSSNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/SSSNode.js) | Post processing node for applying Screen-Space Shadows (SSS) to a scene. |
| [StereoCompositePassNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/StereoCompositePassNode.js) | A special (abstract) render pass node that renders the scene as a stereoscopic image. |
| [StereoPassNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/StereoPassNode.js) | A special render pass node that renders the scene as a stereoscopic image. |
| [TAAUNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/TAAUNode.js) | A special node that performs Temporal Anti-Aliasing Upscaling (TAAU). |
| [TemporalReprojectNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/TemporalReprojectNode.js) | Temporal reprojection pass for denoising screen-space effects (SSGI, SSR, etc.). |
| [TRAANode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/TRAANode.js) | A special node that applies TRAA (Temporal Reprojection Anti-Aliasing). |
| [TransitionNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/display/TransitionNode.js) | Post processing node for creating a transition effect between scenes. |

## Tsl/lighting

| File | What it is |
|---|---|
| [ClusteredLightsNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/lighting/ClusteredLightsNode.js) | A custom version of LightsNode implementing Forward+ clustered shading: the view frustum is subdivided into a 3D grid of clusters (X × Y screen tiles times an exponentially-spaced set of Z depth slices), and each cluster holds onl |
| [DynamicLightsNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/lighting/DynamicLightsNode.js) | A custom version of LightsNode that batches supported analytic lights into uniform arrays and loops. |
| [LightProbeGridNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/lighting/LightProbeGridNode.js) | The light node that applies a LightProbeGrid to the scene. |

## Tsl/lighting/data

| File | What it is |
|---|---|
| [AmbientLightDataNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/lighting/data/AmbientLightDataNode.js) | Batched data node for ambient lights in dynamic lighting mode. |
| [DirectionalLightDataNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/lighting/data/DirectionalLightDataNode.js) | Batched data node for directional lights in dynamic lighting mode. |
| [HemisphereLightDataNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/lighting/data/HemisphereLightDataNode.js) | Batched data node for hemisphere lights in dynamic lighting mode. |
| [PointLightDataNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/lighting/data/PointLightDataNode.js) | Batched data node for point lights in dynamic lighting mode. |
| [SpotLightDataNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/lighting/data/SpotLightDataNode.js) | Batched data node for simple spot lights in dynamic lighting mode. |

## Tsl/math

| File | What it is |
|---|---|
| [Bayer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/math/Bayer.js) | This TSL function can be used to sample a Bayer16 texture which is a 16x16 texture with a Bayer Matrix pattern. |
| [curlNoise.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/math/curlNoise.js) | 3D Curl noise in TSL. |
| [voronoiNoise.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/math/voronoiNoise.js) | Generates a pseudo-random vec2 from the given coordinate. |

## Tsl/shadows

| File | What it is |
|---|---|
| [TileShadowNode.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/shadows/TileShadowNode.js) | A class that extends ShadowBaseNode to implement tiled shadow mapping. |
| [TileShadowNodeHelper.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/shadows/TileShadowNodeHelper.js) | Helper class to manage and display debug visuals for TileShadowNode. |

## Tsl/utils

| File | What it is |
|---|---|
| [GroundedSkybox.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/utils/GroundedSkybox.js) | Projects the world position onto a sphere whose bottom is clipped by a ground disk, then returns a vector usable for sampling an environment cube map. |
| [HierarchicalHashedWeyl.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/utils/HierarchicalHashedWeyl.js) | Hierarchical Hashed Weyl (HHW): texture-free noise where each aligned 8×8 tile gets a scrambled three-level hierarchical rank pattern and a hashed phase, shifted by a Weyl sequence over time. |
| [ImpostorUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/utils/ImpostorUtils.js) | Blends the views of an impostor with a dither: one of the two nearest elevation rows is picked per pixel, and its two views nearest to the azimuth of the camera are blended, weighted by their coverage. |
| [Raymarching.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/utils/Raymarching.js) | TSL function for performing raymarching in a box-area using the specified number of steps and a callback function. |
| [RNoise.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/utils/RNoise.js) | Per-dimension steps (0.32 fixed point) of the R1, R2, R3 and R4 generalized golden ratio low-discrepancy sequences: round( fract( 1 / phi_d ** k ) * 2 ** 32 ), where phi_d is the real root of x ** ( d + 1 ) = x + 1. |
| [SoftParticles.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/utils/SoftParticles.js) | Computes an opacity node for soft particles, based on the "Soft Particles" white paper (NVIDIA, Tristan Lorach). |
| [SpecularHelpers.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/utils/SpecularHelpers.js) | Sentinel ray length the SSR pass writes for misses (no screen-space hit), set far above any real hit distance so a single magnitude test separates misses from hits and survives .max( 0 ). |
| [TAAUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/utils/TAAUtils.js) | clipAABB, flickerReduction, sampleCurrentDepth |
| [traceLinear.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/utils/traceLinear.js) | Marches a screen-space ray through the depth one sample at a time, inside the calling TSL function. |

## Tsl

| File | What it is |
|---|---|
| [WebGLNodesHandler.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/tsl/WebGLNodesHandler.js) | Compatibility loader and builder for TSL Node materials in WebGLRenderer. |

## Utils

| File | What it is |
|---|---|
| [BufferGeometryUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/BufferGeometryUtils.js) | Computes vertex tangents using the MikkTSpace algorithm. |
| [CameraUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/CameraUtils.js) | Set projection matrix and the orientation of a perspective camera to exactly frame the corners of an arbitrary rectangle. |
| [ColorUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/ColorUtils.js) | Sets the given color from a color temperature in Kelvin. |
| [GaussianSplatUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/GaussianSplatUtils.js) | Creates Gaussian splat geometry from packed attribute arrays. |
| [GeometryCompressionUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/GeometryCompressionUtils.js) | Compressed the given geometry's normal attribute by the selected encode method. |
| [GeometryUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/GeometryUtils.js) | Generates 2D-Coordinates along a Hilbert curve. |
| [GutterFillGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/GutterFillGenerator.js) | Fills the gutters of a baked map: the texels outside the charts of a UV atlas, e.g. of a light map or an ambient occlusion map. |
| [ImpostorAtlas.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/ImpostorAtlas.js) | The views of an object baked into atlases, drawn by impostors: azimuths views around the y axis of the object for each elevation, one column per azimuth and one row per elevation. |
| [LDrawUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/LDrawUtils.js) | Utility class for LDraw models. |
| [MeshletGeometryUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/MeshletGeometryUtils.js) | The number of triangles of a meshlet. |
| [Reprojection.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/Reprojection.js) | Maps the current frame to the previous one, for effects that reuse data of the previous frame like temporal anti-aliasing, denoising or reflections. |
| [SceneOptimizer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/SceneOptimizer.js) | This class can be used to optimized scenes by converting individual meshes into BatchedMesh. |
| [SceneUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/SceneUtils.js) | This function creates a mesh for each instance of the given instanced mesh and adds it to a group. |
| [SeamStitchGenerator.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/SeamStitchGenerator.js) | Stitches the seams of a baked map, e.g. of a light map or an ambient occlusion map. |
| [ShadowMapViewer.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/ShadowMapViewer.js) | This is a helper for visualising a given light's shadow map. |
| [ShadowMapViewerGPU.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/ShadowMapViewerGPU.js) | This is a helper for visualising a given light's shadow map. |
| [SkeletonUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/SkeletonUtils.js) | Retargets the skeleton from the given source to the target. |
| [SortUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/SortUtils.js) | Hybrid radix sort from. |
| [unwrapUVs.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/unwrapUVs.js) | Generates a unique UV atlas for the meshes in a hierarchy, measured in world space. |
| [UVsDebug.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/UVsDebug.js) | Function for "unwrapping" and debugging three.js geometries UV mapping. |
| [WebGLTextureUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/WebGLTextureUtils.js) | Returns an uncompressed version of the given compressed texture. |
| [WebGPUTextureUtils.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/WebGPUTextureUtils.js) |  |
| [WorkerPool.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/utils/WorkerPool.js) | A simple pool for managing Web Workers. |

## Webxr

| File | What it is |
|---|---|
| [ARButton.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/ARButton.js) | A utility class for creating a button that allows to initiate immersive AR sessions based on WebXR. |
| [OculusHandModel.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/OculusHandModel.js) | Represents an Oculus hand model. |
| [OculusHandPointerModel.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/OculusHandPointerModel.js) | Represents an Oculus hand pointer model. |
| [Text2D.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/Text2D.js) | A helper function for creating a simple plane mesh that can be used as a text label. |
| [VRButton.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/VRButton.js) | A utility class for creating a button that allows to initiate immersive VR sessions based on WebXR. |
| [WebGLXRFallback.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/WebGLXRFallback.js) | Sets up a construction-time WebGL fallback for WebGPU XR examples. |
| [XRButton.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/XRButton.js) | A utility class for creating a button that allows to initiate immersive XR sessions based on WebXR. |
| [XRControllerModelFactory.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/XRControllerModelFactory.js) | Allows to create controller models for WebXR controllers that can be added as a visual representation to your scene. |
| [XREstimatedLight.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/XREstimatedLight.js) | This class can be used to represent the environmental light of a XR session. |
| [XRHandMeshModel.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/XRHandMeshModel.js) | Represents one of the hand model types XRHandModelFactory might produce depending on the selected profile. |
| [XRHandModelFactory.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/XRHandModelFactory.js) | Similar to XRControllerModelFactory, this class allows to create hand models for WebXR controllers that can be added as a visual representation to your scene. |
| [XRHandPrimitiveModel.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/XRHandPrimitiveModel.js) | Represents one of the hand model types XRHandModelFactory might produce depending on the selected profile. |
| [XRPlanes.js](https://github.com/mrdoob/three.js/tree/dev/examples/jsm/webxr/XRPlanes.js) | A utility class for the WebXR Plane Detection Module. |

---
*Written by `node library/library.mjs pages` from the lists in [data](../data). Change the list, not this page.*
