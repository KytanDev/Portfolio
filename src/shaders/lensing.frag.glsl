precision highp float;
uniform sampler2D tDiffuse;

uniform vec2 uCenter;
uniform float uRadius;
uniform float uStrength;
uniform float uAspect;
uniform float uEnabled;

varying vec2 vUv;

void main()
{
    if (uEnabled < 0.5)
    {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
    }

    vec2 offset = vUv - uCenter;
    offset.x *= uAspect;

    float distanceFromCenter = length(offset);
    float radius = max(uRadius, 0.0001);

    vec2 direction = offset / max(distanceFromCenter, 0.0001);
    float distortion = uStrength * radius * radius / max(distanceFromCenter, radius * 0.5);

    float falloff = 1.0 - smoothstep(radius * 2.0, radius * 6.0, distanceFromCenter);

    vec2 displacement = direction * distortion * falloff;
    displacement.x /= uAspect;

    vec2 distortedUV = vUv - displacement;
    distortedUV = clamp(distortedUV, 0.0, 1.0);
    gl_FragColor = texture2D(tDiffuse, distortedUV);
}