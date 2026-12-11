import * as THREE from 'three';

import vertexShader from './lensing.vert.glsl?raw';
import fragmentShader from './lensing.frag.glsl?raw';

export const GravitationalLensing = 
{
    uniforms:
    {
        tDiffuse: { value: null },
        uCenter: { value: new THREE.Vector2(0.5, 0.5)},
        uRadius: { value: 0.05 },
        uStrength: { valie: 0.5},
        uAspect: { value: 1.0 },
        uEnabled: { value: 0.0}
    },

    vertexShader: vertexShader,
    fragmentShader: fragmentShader
};