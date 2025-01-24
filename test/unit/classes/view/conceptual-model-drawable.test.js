(function() {
    'use strict';

/**
*   Seems like testing elements that contains d3 is apinfull. 
*   Leave it for now.
*
*/
    describe('ConceptualModelDrawableEntity test', function() {
        var entity;
        var sut;
        var ConceptualModelDrawableEntity;

        var Entity;
        var Classification;

        var modelCanvas;
        var modelLinksContext;
        var modelGraphicContext;

        //mocking d3, by some reason the global d3 will not be created
        window.d3 = {
            select: function() {
                return this;
            },
            append: function() {
                return this;
            },
            attr: function(attr) {
                return this;
            },
            scaleExtent: function() {
                return this;
            },
            zoom: function() {

                return this;
            },
            style: function() {
                return this;
            },
            transform: function() {
                return this;
            },
            classed: function() {
                return this;
            },
            call: function() {
                return this;
            },
            on: function() {
                return this;
            },
            data: function() {
                return this;
            },
            selectAll: function() {
                return this;
            },
            remove: function() {
                return this;
            },
            drag: function() {
                return this;
            },
            datum: function() {
                return this;
            },
            enter: function() {
                return this;
            },
            node: function() {
                return this;
            },
            getBBox: function() {
                return this;
            },
            text: function() {
                return this;
            },
            behavior: {
                on: function() {
                    return this;
                },
                origin: function() {

                    return this;
                },
                drag: function() {
                    return this;
                },
                scaleExtent: function() {
                    return this;
                },
                zoom: function() {
                    return this;
                }
            },
            translate: [
                [0, 0]
            ],

            event: {
                x: 1,
                y: 1
            }
        };


        // Load your module.
        beforeEach(function() {
            module('customizerApp', function ($translateProvider) {
                $translateProvider.translations('en', {});
            });
            inject(function(_ConceptualModelDrawableEntity_, _Entity_, _Classification_) {
                ConceptualModelDrawableEntity = _ConceptualModelDrawableEntity_;
                Entity = _Entity_;
                Classification = _Classification_;

                entity = { entity: new Entity('entity') };

                modelCanvas = d3.select('#main-model-canvas').append('svg:svg');
                modelLinksContext = modelCanvas.append('g').attr('id', 'modelLinks').classed('active', true);
                modelGraphicContext = modelCanvas.append('g').data([{ x: 100, y: 100 }]);
                sut = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, entity, {});
            });
        });

        xit('ConceptualModelDrawableEntity should calculate connection coordinates', function() {
            
            



        });

        it('ConceptualModelDrawableEntity must remove entity connections and reverse connections', function() {
            var entity1 = { entity: new Entity('parent') };
            var entity2 = { entity: new Entity('child 1') };
            var entity3 = { entity: new Entity('child 2') };
            var entity4 = { entity: new Entity('child 2.1') };

            var cmd1 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, entity1, {});
            var cmd2 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, entity2, {});
            var cmd3 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, entity3, {});
            var cmd4 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, entity4, {});

            cmd2.addConnection(cmd1);
            cmd3.addConnection(cmd1);
            cmd4.addConnection(cmd3);

            expect(cmd1.connections.length).toEqual(2);
            expect(cmd1.connections[1].object).toEqual(cmd3);

            expect(cmd3.connections).not.toEqual([]);
            expect(cmd4.connections).not.toEqual([]);

            cmd3.removeAllConnections();

            expect(cmd1.connections.length).toEqual(1);
            expect(cmd1.connections[0].object).not.toEqual(cmd3);

            expect(cmd3.connections).toEqual([]);
            expect(cmd4.connections).toEqual([]);
        });

        it('ConceptualModelDrawableEntity must call method to remove reverse connections', function() {
            var entity1 = { entity: new Entity('parent') };
            var entity2 = { entity: new Entity('child 1') };
            var entity3 = { entity: new Entity('child 2') };
            var entity4 = { entity: new Entity('child 2.1') };

            var cmd1 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, entity1, {});
            var cmd2 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, entity2, {});
            var cmd3 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, entity3, {});
            var cmd4 = new ConceptualModelDrawableEntity(modelGraphicContext, modelLinksContext, entity4, {});

            cmd2.addConnection(cmd1);
            cmd3.addConnection(cmd1);
            cmd4.addConnection(cmd3);

            var removeReverceConnection = function(item) {};

            cmd1.removeReverceConnection = removeReverceConnection;
            spyOn(cmd1, 'removeReverceConnection');

            cmd2.removeReverceConnection = removeReverceConnection;
            spyOn(cmd2, 'removeReverceConnection');

            cmd4.removeReverceConnection = removeReverceConnection;
            spyOn(cmd4, 'removeReverceConnection');

            cmd3.removeAllConnections();

            expect(cmd1.removeReverceConnection).toHaveBeenCalledWith(cmd3);
            expect(cmd2.removeReverceConnection).not.toHaveBeenCalled();
            expect(cmd4.removeReverceConnection).toHaveBeenCalledWith(cmd3);
        });

    });
})();