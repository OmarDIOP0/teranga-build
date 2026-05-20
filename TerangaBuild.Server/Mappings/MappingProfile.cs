using AutoMapper;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Chantiers;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Models.Entities.Stock;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // Chantier mappings
            CreateMap<Chantier, ChantierDto>()
                .ForMember(dest => dest.ClientNom, opt => opt.MapFrom(src => src.Client != null ? src.Client.RaisonSociale : null));
            CreateMap<Chantier, ChantierListDto>()
                .ForMember(dest => dest.ClientNom, opt => opt.MapFrom(src => src.Client != null ? src.Client.RaisonSociale : string.Empty));
            CreateMap<CreateChantierDto, Chantier>();
            CreateMap<UpdateChantierDto, Chantier>()
                .ForAllMembers(opts => opts.Condition((src, dest, srcMember) => srcMember != null));

            // Client mappings
            CreateMap<Client, ClientDto>();
            CreateMap<CreateClientDto, Client>();
            CreateMap<UpdateClientDto, Client>();

            // Employe mappings
            CreateMap<Employe, EmployeDto>();
            CreateMap<CreateEmployeDto, Employe>();
            CreateMap<UpdateEmployeDto, Employe>();

            // Fournisseur mappings
            CreateMap<Fournisseur, FournisseurDto>();
            CreateMap<CreateFournisseurDto, Fournisseur>();
            CreateMap<UpdateFournisseurDto, Fournisseur>();

            // Materiaux mappings
            //CreateMap<Materiaux, MateriauxDto>();
            //CreateMap<CreateMateriauxDto, Materiaux>();
            //CreateMap<UpdateMateriauxDto, Materiaux>();

            // Equipement mappings
            CreateMap<Equipement, EquipementDto>();
            CreateMap<CreateEquipementDto, Equipement>();
            CreateMap<UpdateEquipementDto, Equipement>();

            // Devis mappings
            CreateMap<Devis, DevisDto>()
                .ForMember(dest => dest.ClientNom, opt => opt.MapFrom(src => src.Client != null ? src.Client.RaisonSociale : null));
            CreateMap<CreateDevisDto, Devis>();
            CreateMap<UpdateDevisDto, Devis>();

            // LigneDevis mappings
            //CreateMap<LigneDevis, LigneDevisDto>()
            //    .ForMember(dest => dest.MateriauxNom, opt => opt.MapFrom(src => src.Materiaux != null ? src.Materiaux.Nom : null))
            //    //.ForMember(dest => dest.TotalHT, opt => opt.MapFrom(src => src.Quantite * src.PrixUnitaire));
            //CreateMap<CreateLigneDevisDto, LigneDevis>();

            // Facture mappings
            CreateMap<Facture, FactureDto>()
                .ForMember(dest => dest.ClientNom, opt => opt.MapFrom(src => src.Client != null ? src.Client.RaisonSociale : null))
                .ForMember(dest => dest.MontantHT, opt => opt.MapFrom(src => src.Lignes.Sum(l => l.Quantite * l.PrixUnitaire)));
            CreateMap<CreateFactureDto, Facture>();
            CreateMap<UpdateFactureDto, Facture>();

            // Paiement mappings
            CreateMap<Paiement, PaiementDto>()
                .ForMember(dest => dest.FactureNumero, opt => opt.MapFrom(src => src.Facture != null ? src.Facture.Numero : null));
            CreateMap<CreatePaiementDto, Paiement>();

            // Utilisateur mappings
            CreateMap<Utilisateur, UtilisateurInfoResponse>();
            //CreateMap<CreateUtilisateurDto, Utilisateur>();
            //CreateMap<UpdateUtilisateurDto, Utilisateur>();

            // TacheChantier mappings
            //CreateMap<TacheChantier, TacheChantierDto>()
            //    .ForMember(dest => dest.ChantierNom, opt => opt.MapFrom(src => src.Chantier != null ? src.Chantier.Nom : null))
            //    .ForMember(dest => dest.AssigneNom, opt => opt.MapFrom(src => src.Assigne != null ? $"{src.Assigne.Prenom} {src.Assigne.Nom}" : null));
            //CreateMap<CreateTacheChantierDto, TacheChantier>();
            //CreateMap<UpdateTacheChantierDto, TacheChantier>();

            // DepenseChantier mappings
            //CreateMap<DepenseChantier, DepenseChantierDto>()
            //    .ForMember(dest => dest.ChantierNom, opt => opt.MapFrom(src => src.Chantier != null ? src.Chantier.Nom : null))
            //    .ForMember(dest => dest.FournisseurNom, opt => opt.MapFrom(src => src.Fournisseur != null ? src.Fournisseur.Nom : null));
            //CreateMap<CreateDepenseChantierDto, DepenseChantier>();

            // MouvementStock mappings
            CreateMap<MouvementStock, MouvementStockDto>()
                .ForMember(dest => dest.MateriauDesignation, opt => opt.MapFrom(src => src.Materiaux != null ? src.Materiaux.Designation : null));
            CreateMap<CreateMouvementStockDto, MouvementStock>();

            // AuditLog mappings
            //CreateMap<AuditLog, AuditLogDto>()
            //    .ForMember(dest => dest.UtilisateurNom, opt => opt.MapFrom(src => src.Utilisateur != null ? $"{src.Utilisateur.Prenom} {src.Utilisateur.Nom}" : null));
        }
    }
}
